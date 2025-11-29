import axios from 'axios';

export const api = axios.create({ baseURL: '/api' });

export async function uploadFile(file: File) {
  const body = new FormData();
  body.append('file', file);
  const { data } = await api.post('/uploads', body, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return data as { url: string };
}