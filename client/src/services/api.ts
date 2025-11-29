import axios from 'axios';
import { Project } from '@/types/editor';

const api = axios.create({ baseURL: '/api' });

export async function saveProject(p: Project) {
  const { data } = await api.post('/projects', p);
  return data as { id: string };
}

export async function loadProject(id: string) {
  const { data } = await api.get(`/projects/${id}`);
  return data as Project;
}