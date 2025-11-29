import { useEditor } from '@/context/useEditor';
import { clsx } from 'clsx';

const Icon = ({ path }: { path: string }) => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={path} />
  </svg>
);

export default function TextToolbar() {
  const { selectedId, updateLayer, project } = useEditor();
  const layer = project.layers.find((l) => l.id === selectedId && l.type === 'text');
  if (!layer) return null;

  const upd = (key: string, val: any) =>
    updateLayer(layer.id, (l) => ({ ...l, style: { ...l.style, [key]: val } }));

  return (
    <div className="absolute top-20 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-2 bg-slate-800/80 backdrop-blur rounded-lg border border-slate-700 text-slate-100 shadow-lg z-10">
      {/* font size */}
      <input
        type="number"
        value={layer.style?.fontSize ?? 20}
        onChange={(e) => upd('fontSize', Number(e.target.value))}
        className="w-18 px-2 py-1 bg-slate-900 border border-slate-600 rounded"
      />

      {/* colour */}
      <input
        type="color"
        value={layer.style?.fill ?? '#ffffff'}
        onChange={(e) => upd('fill', e.target.value)}
        className="w-8 h-8 p-0 bg-transparent border-none rounded cursor-pointer"
      />

      {/* bold */}
      <button
        onClick={() => upd('fontStyle', layer.style?.fontStyle === 'bold' ? 'normal' : 'bold')}
        className={clsx('p-1.5 rounded', layer.style?.fontStyle === 'bold' ? 'bg-indigo-600' : 'bg-slate-700 hover:bg-slate-600')}
        title="Bold"
      >
        <Icon path="M6 4h8a4 4 0 014 4 4 4 0 01-4 4H6zM6 12h10a4 4 0 014 4 4 4 0 01-4 4H6z" />
      </button>

      {/* italic */}
      <button
        onClick={() => upd('fontStyle', layer.style?.fontStyle === 'italic' ? 'normal' : 'italic')}
        className={clsx('p-1.5 rounded', layer.style?.fontStyle === 'italic' ? 'bg-indigo-600' : 'bg-slate-700 hover:bg-slate-600')}
        title="Italic"
      >
        <Icon path="M10 4h4l-4 16h-4z" />
      </button>

      {/* underline */}
      <button
        onClick={() => upd('textDecoration', layer.style?.textDecoration === 'underline' ? '' : 'underline')}
        className={clsx('p-1.5 rounded', layer.style?.textDecoration === 'underline' ? 'bg-indigo-600' : 'bg-slate-700 hover:bg-slate-600')}
        title="Underline"
      >
        U
      </button>

      {/* stroke (border) */}
      <input
        type="color"
        value={layer.style?.stroke ?? '#ffffff'}
        onChange={(e) => upd('stroke', e.target.value)}
        className="w-8 h-8 p-0 bg-transparent border-none rounded cursor-pointer"
        title="Border colour"
      />

      <input
        type="number"
        value={layer.style?.strokeWidth ?? 0}
        onChange={(e) => upd('strokeWidth', Number(e.target.value))}
        className="w-16 px-2 py-1 bg-slate-900 border border-slate-600 rounded"
        placeholder="px"
      />
    </div>
  );
}