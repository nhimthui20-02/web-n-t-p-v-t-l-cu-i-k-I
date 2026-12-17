import express from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import crypto from 'node:crypto';
import type { Request, Response } from 'express';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.resolve(__dirname, 'data');
const RESULTS_FILE = path.join(DATA_DIR, 'exam-results.json');

export interface ExamResultRecord {
  id: string;
  studentName: string;
  className: string;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  score: number;
  rating: string;
  durationSeconds: number;
  submittedAt: string;
  levelBreakdown: {
    nhanBiet: { correct: number; total: number };
    thongHieu: { correct: number; total: number };
    vanDung: { correct: number; total: number };
    vanDungCao: { correct: number; total: number };
  };
}

let writeQueue: Promise<void> = Promise.resolve();

async function ensureDataFile(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(RESULTS_FILE);
  } catch {
    await fs.writeFile(RESULTS_FILE, '[]', 'utf8');
  }
}

async function readResults(): Promise<ExamResultRecord[]> {
  await ensureDataFile();
  try {
    const raw = await fs.readFile(RESULTS_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeResults(records: ExamResultRecord[]): Promise<void> {
  await ensureDataFile();
  const tmpFile = `${RESULTS_FILE}.tmp`;
  await fs.writeFile(tmpFile, JSON.stringify(records, null, 2), 'utf8');
  await fs.rename(tmpFile, RESULTS_FILE);
}

function getRating(score: number): string {
  if (score >= 9) return 'Xuất sắc';
  if (score >= 8) return 'Giỏi';
  if (score >= 6.5) return 'Khá';
  if (score >= 5) return 'Đạt';
  return 'Cần cố gắng thêm';
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '256kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.get('/api/exam-results', async (req: Request, res: Response) => {
    try {
      const results = await readResults();
      const classFilter = typeof req.query.className === 'string' ? req.query.className.trim().toLowerCase() : '';
      const searchFilter = typeof req.query.search === 'string' ? req.query.search.trim().toLowerCase() : '';

      const filtered = results.filter((item) => {
        const matchesClass = !classFilter || classFilter === 'all' || item.className.toLowerCase() === classFilter;
        const matchesSearch =
          !searchFilter ||
          item.studentName.toLowerCase().includes(searchFilter) ||
          item.className.toLowerCase().includes(searchFilter);
        return matchesClass && matchesSearch;
      });

      filtered.sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime());
      res.json({ results: filtered });
    } catch (error) {
      console.error('Failed to read exam results:', error);
      res.status(500).json({ error: 'Không thể tải danh sách kết quả kiểm tra.' });
    }
  });

  app.post('/api/exam-results', async (req: Request, res: Response) => {
    try {
      const body = req.body ?? {};
      const studentName = typeof body.studentName === 'string' ? body.studentName.trim() : '';
      const className = typeof body.className === 'string' ? body.className.trim() : '';
      const correctCount = Number(body.correctCount);
      const wrongCount = Number(body.wrongCount);
      const unansweredCount = Number(body.unansweredCount);
      const durationSeconds = Number(body.durationSeconds);

      if (!studentName || studentName.length > 100) {
        res.status(400).json({ error: 'Họ và tên không hợp lệ.' });
        return;
      }
      if (!className || className.length > 30) {
        res.status(400).json({ error: 'Tên lớp không hợp lệ.' });
        return;
      }
      if (
        !Number.isInteger(correctCount) ||
        !Number.isInteger(wrongCount) ||
        !Number.isInteger(unansweredCount) ||
        correctCount < 0 ||
        wrongCount < 0 ||
        unansweredCount < 0 ||
        correctCount + wrongCount + unansweredCount !== 30
      ) {
        res.status(400).json({ error: 'Dữ liệu số câu không hợp lệ (tổng phải bằng 30).' });
        return;
      }
      if (!Number.isFinite(durationSeconds) || durationSeconds < 0 || durationSeconds > 2700) {
        res.status(400).json({ error: 'Thời gian làm bài không hợp lệ.' });
        return;
      }

      const rawScore = (correctCount / 30) * 10;
      const score = Math.round(rawScore * 100) / 100;
      const rating = getRating(score);

      const levelBreakdown = body.levelBreakdown && typeof body.levelBreakdown === 'object'
        ? {
            nhanBiet: {
              correct: Number(body.levelBreakdown.nhanBiet?.correct) || 0,
              total: Number(body.levelBreakdown.nhanBiet?.total) || 10,
            },
            thongHieu: {
              correct: Number(body.levelBreakdown.thongHieu?.correct) || 0,
              total: Number(body.levelBreakdown.thongHieu?.total) || 10,
            },
            vanDung: {
              correct: Number(body.levelBreakdown.vanDung?.correct) || 0,
              total: Number(body.levelBreakdown.vanDung?.total) || 7,
            },
            vanDungCao: {
              correct: Number(body.levelBreakdown.vanDungCao?.correct) || 0,
              total: Number(body.levelBreakdown.vanDungCao?.total) || 3,
            },
          }
        : {
            nhanBiet: { correct: 0, total: 10 },
            thongHieu: { correct: 0, total: 10 },
            vanDung: { correct: 0, total: 7 },
            vanDungCao: { correct: 0, total: 3 },
          };

      const record: ExamResultRecord = {
        id: crypto.randomUUID(),
        studentName,
        className,
        totalQuestions: 30,
        correctCount,
        wrongCount,
        unansweredCount,
        score,
        rating,
        durationSeconds: Math.round(durationSeconds),
        submittedAt: new Date().toISOString(),
        levelBreakdown,
      };

      await new Promise<void>((resolve, reject) => {
        writeQueue = writeQueue.then(async () => {
          const existing = await readResults();
          existing.push(record);
          await writeResults(existing);
        });
        writeQueue.then(resolve).catch(reject);
      });

      res.status(201).json({ result: record });
    } catch (error) {
      console.error('Failed to save exam result:', error);
      res.status(500).json({ error: 'Không thể lưu kết quả bài kiểm tra.' });
    }
  });

  app.delete('/api/exam-results/:id', async (req: Request, res: Response) => {
    try {
      const id = req.params.id;
      let removed = false;
      await new Promise<void>((resolve, reject) => {
        writeQueue = writeQueue.then(async () => {
          const existing = await readResults();
          const next = existing.filter((item) => item.id !== id);
          removed = next.length !== existing.length;
          if (removed) {
            await writeResults(next);
          }
        });
        writeQueue.then(resolve).catch(reject);
      });

      if (!removed) {
        res.status(404).json({ error: 'Không tìm thấy bản ghi.' });
        return;
      }
      res.json({ ok: true });
    } catch (error) {
      console.error('Failed to delete exam result:', error);
      res.status(500).json({ error: 'Không thể xóa bản ghi.' });
    }
  });

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Physics Master server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Server failed to start:', err);
  process.exit(1);
});
