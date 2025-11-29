import express from 'express';
import { v4 as uuid } from 'uuid';
import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'fs';
import { Project } from '../types/editor.js';

const router = express.Router();
const DATA_DIR = 'server/data/projects';
mkdirSync(DATA_DIR, { recursive: true });

router.post('/', (req, res) => {
  const proj: Project = req.body;
  const id = proj.id ?? uuid();
  proj.id = id;
  proj.updatedAt = new Date().toISOString();
  if (!proj.createdAt) proj.createdAt = proj.updatedAt;
  writeFileSync(`${DATA_DIR}/${id}.json`, JSON.stringify(proj));
  res.json({ id });
});

router.get('/:id', (req, res) => {
  const file = `${DATA_DIR}/${req.params.id}.json`;
  if (!existsSync(file)) return res.status(404).json({ error: 'Not found' });
  const data = JSON.parse(readFileSync(file, 'utf-8')) as Project;
  res.json(data);
});

export default router;