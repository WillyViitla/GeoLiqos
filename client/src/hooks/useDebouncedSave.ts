import { useEffect } from 'react';
import { useEditor } from '@/context/useEditor';
import { saveProject } from '@/services/api';

export default function useDebouncedSave(ms: number) {
  const { project } = useEditor();
  useEffect(() => {
    const t = setTimeout(() => {
      if (!project.layers.length) return;
      saveProject(project);
    }, ms);
    return () => clearTimeout(t);
  }, [project]);
}