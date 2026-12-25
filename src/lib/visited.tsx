import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';

import { cleanNote, isValidVisitDate, normalizeVisited, toISODate, VisitedMap, VisitRecord } from './diary';
import { deleteAllPhotos, deletePhoto } from './photos';

export type { VisitRecord } from './diary';

// Keep this key: it holds everything saved since the first version.
const STORAGE_KEY = 'travelKitaabe.visited.v1';

type VisitedContextValue = {
  loaded: boolean;
  visited: VisitedMap;
  isVisited: (placeId: string) => boolean;
  markVisited: (placeId: string) => void;
  unmarkVisited: (placeId: string) => void;
  addPhoto: (placeId: string, fileName: string) => void;
  removePhoto: (placeId: string, fileName: string) => void;
  setNote: (placeId: string, note: string) => void;
  deleteNote: (placeId: string) => void;
  /** Returns false (and changes nothing) if the date is invalid or in the future. */
  setVisitDate: (placeId: string, isoDate: string) => boolean;
  deleteVisitDate: (placeId: string) => void;
};

const VisitedContext = createContext<VisitedContextValue | null>(null);

export function VisitedProvider({ children }: { children: ReactNode }) {
  const [visited, setVisited] = useState<VisitedMap>({});
  const [loaded, setLoaded] = useState(false);
  const current = useRef<VisitedMap>({});
  const ready = useRef(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        const data = normalizeVisited(raw ? JSON.parse(raw) : {});
        current.current = data;
        setVisited(data);
      })
      .catch((e) => console.warn('Could not load visited places', e))
      .finally(() => {
        ready.current = true;
        setLoaded(true);
      });
  }, []);

  // Change one record, then save. Ignored until saved data has loaded,
  // so an early tap can never overwrite what is on the phone.
  const update = useCallback((id: string, fn: (rec: VisitRecord | undefined) => VisitRecord | undefined) => {
    if (!ready.current) return;
    const prev = current.current;
    const nextRec = fn(prev[id]);
    if (nextRec === prev[id]) return;
    const next = { ...prev };
    if (nextRec) next[id] = nextRec;
    else delete next[id];
    current.current = next;
    setVisited(next);
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next)).catch((e) =>
      console.warn('Could not save visited places', e),
    );
  }, []);

  const value = useMemo<VisitedContextValue>(
    () => ({
      loaded,
      visited,
      isVisited: (id) => id in visited,
      markVisited: (id) =>
        update(id, (rec) => rec ?? { visitedAt: new Date().toISOString(), visitDate: toISODate(new Date()), photos: [] }),
      unmarkVisited: (id) => {
        if (!ready.current) return;
        deleteAllPhotos(id);
        update(id, () => undefined);
      },
      addPhoto: (id, fileName) => update(id, (rec) => rec && { ...rec, photos: [...rec.photos, fileName] }),
      removePhoto: (id, fileName) => {
        if (!ready.current) return;
        deletePhoto(id, fileName);
        update(id, (rec) => rec && { ...rec, photos: rec.photos.filter((f) => f !== fileName) });
      },
      setNote: (id, note) =>
        update(id, (rec) => {
          if (!rec) return rec;
          const { note: _old, ...rest } = rec;
          const cleaned = cleanNote(note);
          return cleaned ? { ...rest, note: cleaned } : rest;
        }),
      deleteNote: (id) =>
        update(id, (rec) => {
          if (!rec) return rec;
          const { note: _old, ...rest } = rec;
          return rest;
        }),
      setVisitDate: (id, isoDate) => {
        if (!isValidVisitDate(isoDate)) return false;
        update(id, (rec) => rec && { ...rec, visitDate: isoDate });
        return true;
      },
      deleteVisitDate: (id) => update(id, (rec) => rec && { ...rec, visitDate: null }),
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
