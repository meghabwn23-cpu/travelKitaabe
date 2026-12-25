import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import { deleteAllPhotos, deletePhoto } from './photos';

const STORAGE_KEY = 'travelKitaabe.visited.v1';

export type VisitRecord = {
  visitedAt: string; // ISO date
  photos: string[]; // saved file names
  note?: string; // short experience written by the user
};

type VisitedMap = Record<string, VisitRecord>;

type VisitedContextValue = {
  loaded: boolean;
  visited: VisitedMap;
  isVisited: (placeId: string) => boolean;
  markVisited: (placeId: string) => void;
  unmarkVisited: (placeId: string) => void;
  addPhoto: (placeId: string, fileName: string) => void;
  removePhoto: (placeId: string, fileName: string) => void;
  setNote: (placeId: string, note: string) => void;
};

const VisitedContext = createContext<VisitedContextValue | null>(null);

export function VisitedProvider({ children }: { children: ReactNode }) {
  const [visited, setVisited] = useState<VisitedMap>({});
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (raw) setVisited(JSON.parse(raw) as VisitedMap);
      })
      .catch((e) => console.warn('Could not load visited places', e))
      .finally(() => setLoaded(true));
  }, []);

  // Update state and save to the phone in one step.
  const update = useCallback((fn: (prev: VisitedMap) => VisitedMap) => {
    setVisited((prev) => {
      const next = fn(prev);
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next)).catch((e) =>
        console.warn('Could not save visited places', e),
      );
      return next;
    });
  }, []);

  const value = useMemo<VisitedContextValue>(
    () => ({
      loaded,
      visited,
      isVisited: (id) => id in visited,
      markVisited: (id) =>
        update((prev) =>
          id in prev ? prev : { ...prev, [id]: { visitedAt: new Date().toISOString(), photos: [] } },
        ),
      unmarkVisited: (id) => {
        deleteAllPhotos(id);
        update((prev) => {
          const { [id]: _removed, ...rest } = prev;
          return rest;
        });
      },
      addPhoto: (id, fileName) =>
        update((prev) => {
          const rec = prev[id];
          if (!rec) return prev;
          return { ...prev, [id]: { ...rec, photos: [...rec.photos, fileName] } };
        }),
      removePhoto: (id, fileName) => {
        deletePhoto(id, fileName);
        update((prev) => {
          const rec = prev[id];
          if (!rec) return prev;
          return { ...prev, [id]: { ...rec, photos: rec.photos.filter((f) => f !== fileName) } };
        });
      },
      setNote: (id, note) =>
        update((prev) => {
          const rec = prev[id];
          if (!rec) return prev;
          return { ...prev, [id]: { ...rec, note: note.trim() ? note.trim() : undefined } };
        }),
    }),
    [loaded, visited, update],
  );

  return <VisitedContext.Provider value={value}>{children}</VisitedContext.Provider>;
}

export function useVisited(): VisitedContextValue {
  const ctx = useContext(VisitedContext);
  if (!ctx) throw new Error('useVisited must be used inside VisitedProvider');
  return ctx;
}
