import { create } from 'zustand';
import { Layer, Project, CountryCode } from '@/types/editor';
import { v4 as uuid } from 'uuid';

interface EditorState {
  project: Project;
  selectedId: string | null;
  history: Project[];
  historyIdx: number;
  setCountry: (c: CountryCode) => void;
  addLayer: (l: Omit<Layer, 'id'>) => void;
  updateLayer: (id: string, updater: (l: Layer) => Layer) => void;
  removeLayer: (id: string) => void;
  reorderLayer: (id: string, dir: -1 | 1) => void;
  selectLayer: (id: string | null) => void;
  saveHistory: () => void;
  undo: () => void;
  redo: () => void;
  loadProject: (p: Project) => void;
}

const emptyProject = (country: CountryCode): Project => ({
  country,
  backgroundUrl: `/maps/${country}.svg`,
  layers: [],
});

export const useEditor = create<EditorState>((set, get) => ({
  project: emptyProject('ee'),
  selectedId: null,
  history: [],
  historyIdx: -1,

  setCountry: (c) => set({ project: emptyProject(c) }),

  addLayer: (layer) => {
    const newLayer = { ...layer, id: uuid() };
    const proj = { ...get().project, layers: [...get().project.layers, newLayer] };
    set({ project: proj });
    get().saveHistory();
  },

  updateLayer: (id, updater) => {
    const layers = get().project.layers.map((l) => (l.id === id ? updater(l) : l));
    set({ project: { ...get().project, layers } });
  },

  removeLayer: (id) => {
    const layers = get().project.layers.filter((l) => l.id !== id);
    set({ project: { ...get().project, layers }, selectedId: null });
    get().saveHistory();
  },

  reorderLayer: (id, dir) => {
    const arr = [...get().project.layers];
    const idx = arr.findIndex((l) => l.id === id);
    const swap = idx + dir;
    if (swap < 0 || swap >= arr.length) return;
    [arr[idx], arr[swap]] = [arr[swap], arr[idx]];
    set({ project: { ...get().project, layers: arr } });
    get().saveHistory();
  },

  selectLayer: (id) => set({ selectedId: id }),

  saveHistory: () => {
    const { project } = get();
    set((s) => {
      const copy = s.history.slice(0, s.historyIdx + 1);
      copy.push(JSON.parse(JSON.stringify(project)));
      return { history: copy, historyIdx: copy.length - 1 };
    });
  },

  undo: () =>
    set((s) => {
      if (s.historyIdx <= 0) return {};
      const prev = s.history[s.historyIdx - 1];
      return { project: JSON.parse(JSON.stringify(prev)), historyIdx: s.historyIdx - 1 };
    }),

  redo: () =>
    set((s) => {
      if (s.historyIdx >= s.history.length - 1) return {};
      const next = s.history[s.historyIdx + 1];
      return { project: JSON.parse(JSON.stringify(next)), historyIdx: s.historyIdx + 1 };
    }),

  loadProject: (p) => set({ project: p, history: [p], historyIdx: 0 }),
}));