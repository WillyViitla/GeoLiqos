import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import uploadsRoute from './routes/uploads.js';
import projectsRoute from './routes/projects.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const app = express();
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));
app.use('/api/uploads', uploadsRoute);
app.use('/api/projects', projectsRoute);

const PORT = 3000;
app.listen(PORT, () => console.log(`Server on http://localhost:${PORT}`));