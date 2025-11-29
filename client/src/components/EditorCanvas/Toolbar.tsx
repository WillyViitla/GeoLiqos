import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { useEditor } from '@/context/useEditor';
import { uploadFile } from '@/services/upload';
import clsx from 'clsx';
import { v4 as uuid } from 'uuid';
import Button from '@/components/ui/Button';

// tiny icon helpers
const Icon = ({ path }: { path: string }) => (
  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={path} />
  </svg>
);

export default function Toolbar() {
  const { addLayer, project } = useEditor();

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: useCallback(async (files) => {
      const f = files[0];
      const { url } = await uploadFile(f);
      addLayer({ type: 'image', assetId: url, transform: { x: 400, y: 250, width: 100, height: 100 } });
    }, []),
    accept: { 'image/*': [] },
  });

  const addText = () =>
    addLayer({ type: 'text', text: 'Double-click', transform: { x: 400, y: 250 }, style: { fontSize: 24, fill: '#fff' } });

  const addRect = () =>
    addLayer({ type: 'shape', shape: { kind: 'rect', style: { fill: 'rgba(99,102,241,0.5)' } }, transform: { x: 400, y: 250, width: 120, height: 80 } });

  const exportPNG = () => {
    const stage = (window as any).stageRef?.current;
    if (!stage) return;
    const dataURL = stage.toDataURL({ pixelRatio: 2 });
    const link = Object.assign(document.createElement('a'), { download: `geoliqos-${project.country}.png`, href: dataURL });
    link.click();
  };

  return (
    <div className="flex items-center gap-3 p-3 bg-slate-800/70 backdrop-blur border-b border-slate-700 text-slate-100">
      {/* Upload */}
      <div
        {...getRootProps()}
        className={clsx(
          'flex items-center px-3 py-1.5 rounded-md border text-sm cursor-pointer transition',
          isDragActive ? 'bg-indigo-500 border-indigo-400' : 'bg-slate-700 border-slate-600 hover:bg-slate-600'
        )}
      >
        <input {...getInputProps()} />
        <Icon path="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
        {isDragActive ? 'Drop…' : 'Upload icon'}
      </div>

      {/* Add text */}
      <button
        onClick={addText}
        className="flex items-center px-3 py-1.5 rounded-md bg-slate-700 border border-slate-600 hover:bg-slate-600 text-sm"
      >
        <Icon path="M4 7h16M4 12h16m-7 5h7" />
        Add text
      </button>

      {/* Add shape */}
      <button
        onClick={addRect}
        className="flex items-center px-3 py-1.5 rounded-md bg-slate-700 border border-slate-600 hover:bg-slate-600 text-sm"
      >
        <Icon path="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2z" />
        Add shape
      </button>

      <button
        onClick={() => {
            const stage = (window as any).stageRef?.current;
            if (!stage) return;
            const map = project.layers.find((l) => l.type === 'map');
            if (!map) return;
            const scale = Math.min(stage.width() / map.transform.width, stage.height() / map.transform.height) * 0.9;
            stage.scale({ x: scale, y: scale });
            stage.position({
            x: (stage.width() - map.transform.width * scale) / 2 - map.transform.x * scale,
            y: (stage.height() - map.transform.height * scale) / 2 - map.transform.y * scale,
            });
        }}
        className="flex items-center px-3 py-1.5 rounded-md bg-slate-700 border border-slate-600 hover:bg-slate-600 text-sm"
        >
        <Icon path="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5v-4m0 0h-4m4 0l-5-5" />
        Zoom to fit
      </button>

      <div className="flex-1" />

      <Button onClick={exportPNG}>Export PNG</Button>
    </div>
  );
}