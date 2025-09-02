import {create} from 'zustand'

interface GameQueryStore {
  genreId?: number;
  platformId?: number;
  sortOrder?: string;
  searchText?: string;
  setGenreId: (id: number) => void;
  setPlatformId: (id: number) => void;
  setSortOrder: (order: string) => void;
  setSearchText: (text: string) => void;
}

const useGameQueryStore = create<GameQueryStore>(set => ({
  setGenreId: (genreId: number) => set(() => ({genreId})),
  setPlatformId: (platformId: number) => set(() =>  ({platformId})),
  setSortOrder: (sortOrder: string) => set(() =>  ({sortOrder})),
  setSearchText: (searchText: string) => set(() =>  ({searchText, platformId: undefined, genreId: undefined})),
}));

export default useGameQueryStore;