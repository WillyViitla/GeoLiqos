import { useEditor } from '@/context/useEditor';
import { clsx } from 'clsx';

export default function MapColorPopover() {
  const { selectedId, updateLayer, project } = useEditor();
  const map = project.layers.find((l) => l.id === selectedId && l.type === 'map');
  if (!map) return null;

  const upd = (k: string, v: any) =>
    updateLayer(map.id, (l) => ({ ...l, style: { ...l.style, [k]: v } }));

  return (
    <div className="absolute top-20 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-2 bg-slate-800/80 backdrop-blur rounded-lg border border-slate-700 text-slate-100 shadow-lg z-10">
      <label className="text-xs">Hue</label>
      <input type="range" min="-180" max="180" value={map.style?.hue ?? 0} onChange={(e) => upd('hue', Number(e.target.value))} className="w-24" />
      <label className="text-xs">Sat</label>
      <input type="range" min="-1" max="1" step="0.05" value={map.style?.sat ?? 0} onChange={(e) => upd('sat', Number(e.target.value))} className="w-24" />
      <label className="text-xs">Bright</label>
      <input type="range" min="-1" max="1" step="0.05" value={map.style?.bright ?? 0} onChange={(e) => upd('bright', Number(e.target.value))} className="w-24" />
    </div>
  );
}