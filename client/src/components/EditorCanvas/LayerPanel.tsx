// client/src/components/EditorCanvas/LayerPanel.tsx
import { useEditor } from '@/context/useEditor';

export default function LayerPanel() {
  const { project, selectedId, selectLayer, updateLayer, reorderLayer, removeLayer } = useEditor();

  return (
    <div className="w-64 bg-slate-800 border-l border-slate-700 p-3 text-slate-100">
      <h3 className="font-semibold mb-3">Layers</h3>

      <div className="space-y-1">
        {project.layers.map((l) => {
          const isSelected = l.id === selectedId;

          return (
            <div
              key={l.id}
              className={`flex items-center justify-between p-2 border rounded ${
                isSelected ? 'bg-indigo-900/50 border-indigo-500' : 'bg-slate-700 border-slate-600'
              }`}
            >
              {/* layer name – selects when clicked */}
              <button
                onClick={() => selectLayer(l.id)}
                className="flex-1 text-left truncate text-sm hover:opacity-80"
              >
                {l.type}
              </button>

              {/* control strip – completely isolated */}
              <div className="flex gap-1 ml-2">
                <button
                  onClick={() => updateLayer(l.id, (ln) => ({ ...ln, locked: !ln.locked }))}
                  className="px-2 py-1 text-xs rounded bg-slate-600 hover:bg-slate-500"
                  title={l.locked ? 'Unlock' : 'Lock'}
                >
                  {l.locked ? '🔒' : '🔓'}
                </button>

                <button
                  onClick={() => reorderLayer(l.id, -1)}
                  className="px-2 py-1 text-xs rounded bg-slate-600 hover:bg-slate-500"
                  title="Move up"
                >
                  ↑
                </button>

                <button
                  onClick={() => reorderLayer(l.id, 1)}
                  className="px-2 py-1 text-xs rounded bg-slate-600 hover:bg-slate-500"
                  title="Move down"
                >
                  ↓
                </button>

                <button
                  onClick={() => removeLayer(l.id)}
                  className="px-2 py-1 text-xs rounded bg-slate-600 hover:bg-slate-500"
                  title="Delete"
                >
                  🗑
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}