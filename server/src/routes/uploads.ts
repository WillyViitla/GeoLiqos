import express from 'express';
import multer from 'multer';
import { v4 as uuid } from 'uuid';
import path from 'path';
import { sanitizeFilename } from '../utils/sanitizeFilename.js';

const router = express.Router();

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, 'server/uploads'),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `${uuid()}${sanitizeFilename(ext)}`);
  },
});
const upload = multer({ storage });

router.post('/', upload.single('file'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file' });
  res.json({ url: `/uploads/${req.file.filename}` });
});

export default router;