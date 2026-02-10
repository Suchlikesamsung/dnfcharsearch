import { create } from 'zustand';
import type { CharacterSummary } from '@/entities/character/model/types';

type SearchState = {
  serverId: string;
  keyword: string;
  rows: CharacterSummary[];
  serverFilter: string;

  setServerId: (id: string) => void;
  setKeyword: (q: string) => void;
  setRows: (rows: CharacterSummary[]) => void;
  setServerFilter: (id: string) => void;

  resetBeforeSearch: () => void;
  resetAll: () => void;
  hydrateFromSnapshot: (snap: Partial<SearchState>) => void;
};

export const useSearchStore = create<SearchState>()((set) => ({
  serverId: 'all',
  keyword: '',
  rows: [],
  serverFilter: 'all',

  setServerId: (id) => set({ serverId: id }),
  setKeyword: (q) => set({ keyword: q }),
  setRows: (rows) => set({ rows }),
  setServerFilter: (id) => set({ serverFilter: id }),

  resetBeforeSearch: () => set({ serverFilter: 'all', rows: [] }),
  resetAll: () => set({ serverId: 'all', keyword: '', rows: [], serverFilter: 'all' }),
  hydrateFromSnapshot: (snap) =>
    set((prev) => ({
      serverId: snap.serverId ?? prev.serverId,
      keyword: snap.keyword ?? prev.keyword,
      rows: snap.rows ?? prev.rows,
      serverFilter: snap.serverFilter ?? prev.serverFilter,
    })),
}));
