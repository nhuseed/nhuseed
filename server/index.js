require('dotenv').config();
const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3001;
const JWT_SECRET = process.env.JWT_SECRET || 'seed-secret-key-change-in-production';

// 미들웨어
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '..'))); // 정적 파일 서빙 (프론트엔드)

// 업로드 디렉토리 생성
const UPLOAD_DIR = path.join(__dirname, '..', 'uploads', 'materials');
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

// 멀터 설정 (파일 업로드)
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOAD_DIR),
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + '-' + file.originalname);
  }
});
const upload = multer({
  storage,
  limits: { fileSize: 50 * 1024 * 1024 }, // 50MB 제한
  fileFilter: (req, file, cb) => {
    const allowed = ['.pdf', '.doc', '.docx', '.ppt', '.pptx', '.xls', '.xlsx', '.zip', '.hwp', '.jpg', '.png'];
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowed.includes(ext)) cb(null, true);
    else cb(new Error('지원하지 않는 파일 형식입니다.'));
  }
});

// ==================== 데이터베이스 초기화 ====================
const db = new sqlite3.Database(path.join(__dirname, 'seed.db'), (err) => {
  if (err) console.error('DB 연결 실패:', err);
  else console.log('SQLite DB 연결됨');
});

db.serialize(() => {
  // 사용자 테이블
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    name TEXT NOT NULL,
    grade TEXT,
    major TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // 캘린더 일정 테이블
  db.run(`CREATE TABLE IF NOT EXISTS events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT,
    start_date TEXT NOT NULL,
    end_date TEXT NOT NULL,
    all_day INTEGER DEFAULT 0,
    location TEXT,
    created_by INTEGER,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (created_by) REFERENCES users(id)
  )`);

  // 세션 자료 테이블
  db.run(`CREATE TABLE IF NOT EXISTS materials (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT,
    filename TEXT NOT NULL,
    original_name TEXT NOT NULL,
    file_path TEXT NOT NULL,
    file_size INTEGER,
    mime_type TEXT,
    uploaded_by INTEGER,
    uploaded_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (uploaded_by) REFERENCES users(id)
  )`);

  // 더미 사용자 생성 (개발용)
  db.get("SELECT id FROM users WHERE email = 'admin@seeduniv.ac.kr'", [], (err, row) => {
    if (!row) {
      const hash = bcrypt.hashSync('seed1234', 10);
      db.run("INSERT INTO users (email, password, name, grade, major) VALUES (?, ?, ?, ?, ?)",
        ['admin@seeduniv.ac.kr', hash, 'SEED 운영자', '운영진', '투자연구'],
        (err) => {
          if (err) console.error('더미 사용자 생성 실패:', err);
          else console.log('더미 사용자 생성: admin@seeduniv.ac.kr / seed1234');
        }
      );
    }
  });

  // 더미 일정 생성
  db.get("SELECT id FROM events LIMIT 1", [], (err, row) => {
    if (!row) {
      const now = new Date();
      const events = [
        ['SEED 정기 세미나', '주간 투자 리서치 발표 및 토론', now.toISOString().split('T')[0], now.toISOString().split('T')[0], 1, '농협대학교 경영관 301호'],
        ['리서치 보고서 제출 마감', '분기별 기업 분석 보고서 제출', new Date(now.getTime() + 7*86400000).toISOString().split('T')[0], new Date(now.getTime() + 7*86400000).toISOString().split('T')[0], 1, '온라인 제출'],
        ['멤버 워크숍', '신입 부원 오리엔테이션 및 팀 빌딩', new Date(now.getTime() + 14*86400000).toISOString().split('T')[0], new Date(now.getTime() + 14*86400000).toISOString().split('T')[0], 1, '동아리방']
      ];
      const stmt = db.prepare("INSERT INTO events (title, description, start_date, end_date, all_day, location) VALUES (?, ?, ?, ?, ?, ?)");
      events.forEach(e => stmt.run(e));
      stmt.finalize();
    }
  });
});

// ==================== 인증 미들웨어 ====================
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ error: '로그인이 필요합니다.' });

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: '토큰이 유효하지 않습니다.' });
    req.user = user;
    next();
  });
};

// ==================== 인증 라우트 ====================

// 로그인
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: '이메일과 비밀번호를 입력해주세요.' });
  }

  db.get("SELECT * FROM users WHERE email = ?", [email], (err, user) => {
    if (err) return res.status(500).json({ error: '서버 오류' });
    if (!user) return res.status(401).json({ error: '등록되지 않은 이메일입니다.' });

    bcrypt.compare(password, user.password, (err, match) => {
      if (err || !match) return res.status(401).json({ error: '비밀번호가 일치하지 않습니다.' });

      const token = jwt.sign(
        { id: user.id, email: user.email, name: user.name },
        JWT_SECRET,
        { expiresIn: '7d' }
      );
      res.json({
        token,
        user: { id: user.id, email: user.email, name: user.name, grade: user.grade, major: user.major }
      });
    });
  });
});

// 회원가입
app.post('/api/auth/register', (req, res) => {
  const { email, password, name, grade, major } = req.body;
  if (!email || !password || !name) {
    return res.status(400).json({ error: '필수 항목을 입력해주세요.' });
  }

  const hash = bcrypt.hashSync(password, 10);
  db.run("INSERT INTO users (email, password, name, grade, major) VALUES (?, ?, ?, ?, ?)",
    [email, hash, name, grade || '', major || ''],
    function(err) {
      if (err) {
        if (err.message.includes('UNIQUE')) return res.status(409).json({ error: '이미 등록된 이메일입니다.' });
        return res.status(500).json({ error: '서버 오류' });
      }
      const token = jwt.sign(
        { id: this.lastID, email, name },
        JWT_SECRET,
        { expiresIn: '7d' }
      );
      res.json({ token, user: { id: this.lastID, email, name, grade, major } });
    }
  );
});

// 현재 사용자 정보
app.get('/api/auth/me', authenticateToken, (req, res) => {
  db.get("SELECT id, email, name, grade, major, created_at FROM users WHERE id = ?", [req.user.id], (err, user) => {
    if (err) return res.status(500).json({ error: '서버 오류' });
    if (!user) return res.status(404).json({ error: '사용자를 찾을 수 없습니다.' });
    res.json({ user });
  });
});

// ==================== 캘린더 라우트 ====================

// 일정 목록 조회
app.get('/api/events', authenticateToken, (req, res) => {
  db.all("SELECT * FROM events ORDER BY start_date ASC", [], (err, rows) => {
    if (err) return res.status(500).json({ error: '서버 오류' });
    res.json({ events: rows });
  });
});

// 일정 추가
app.post('/api/events', authenticateToken, (req, res) => {
  const { title, description, start_date, end_date, all_day, location } = req.body;
  if (!title || !start_date || !end_date) {
    return res.status(400).json({ error: '제목과 날짜를 입력해주세요.' });
  }

  db.run(
    "INSERT INTO events (title, description, start_date, end_date, all_day, location, created_by) VALUES (?, ?, ?, ?, ?, ?, ?)",
    [title, description || '', start_date, end_date, all_day ? 1 : 0, location || '', req.user.id],
    function(err) {
      if (err) return res.status(500).json({ error: '서버 오류' });
      res.json({ id: this.lastID, message: '일정이 추가되었습니다.' });
    }
  );
});

// 일정 삭제
app.delete('/api/events/:id', authenticateToken, (req, res) => {
  db.run("DELETE FROM events WHERE id = ?", [req.params.id], function(err) {
    if (err) return res.status(500).json({ error: '서버 오류' });
    if (this.changes === 0) return res.status(404).json({ error: '일정을 찾을 수 없습니다.' });
    res.json({ message: '일정이 삭제되었습니다.' });
  });
});

// ==================== 자료 업로드 라우트 ====================

// 자료 목록 조회
app.get('/api/materials', authenticateToken, (req, res) => {
  db.all("SELECT m.*, u.name as uploader_name FROM materials m LEFT JOIN users u ON m.uploaded_by = u.id ORDER BY m.uploaded_at DESC", [], (err, rows) => {
    if (err) return res.status(500).json({ error: '서버 오류' });
    res.json({ materials: rows });
  });
});

// 자료 업로드
app.post('/api/materials', authenticateToken, upload.single('file'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: '파일을 선택해주세요.' });
  const { title, description } = req.body;

  db.run(
    "INSERT INTO materials (title, description, filename, original_name, file_path, file_size, mime_type, uploaded_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
    [title || req.file.originalname, description || '', req.file.filename, req.file.originalname, req.file.path, req.file.size, req.file.mimetype, req.user.id],
    function(err) {
      if (err) return res.status(500).json({ error: '서버 오류' });
      res.json({ id: this.lastID, message: '자료가 업로드되었습니다.' });
    }
  );
});

// 자료 다운로드
app.get('/api/materials/:id/download', authenticateToken, (req, res) => {
  db.get("SELECT * FROM materials WHERE id = ?", [req.params.id], (err, row) => {
    if (err || !row) return res.status(404).json({ error: '자료를 찾을 수 없습니다.' });
    res.download(row.file_path, row.original_name);
  });
});

// 자료 삭제
app.delete('/api/materials/:id', authenticateToken, (req, res) => {
  db.get("SELECT file_path FROM materials WHERE id = ?", [req.params.id], (err, row) => {
    if (err || !row) return res.status(404).json({ error: '자료를 찾을 수 없습니다.' });
    fs.unlink(row.file_path, () => {}); // 파일 삭제 (에러 무시)
    db.run("DELETE FROM materials WHERE id = ?", [req.params.id], function(err) {
      if (err) return res.status(500).json({ error: '서버 오류' });
      res.json({ message: '자료가 삭제되었습니다.' });
    });
  });
});

// ==================== 서버 시작 ====================
app.listen(PORT, () => {
  console.log(`SEED 백엔드 서버 실행 중: http://localhost:${PORT}`);
  console.log(`프론트엔드: http://localhost:${PORT}`);
});

module.exports = app;
