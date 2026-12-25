import { Directory, File, Paths } from 'expo-file-system';

export const MAX_PHOTO_BYTES = 5 * 1024 * 1024; // 5 MB

// Photos live in the app's own Documents folder on the phone.
// We store only file names, because on iOS the full folder path
// can change after an app update.
function placeDir(placeId: string): Directory {
  return new Directory(Paths.document, 'memories', placeId);
}

export function photoUri(placeId: string, fileName: string): string {
  return new File(placeDir(placeId), fileName).uri;
}

export function formatMB(bytes: number): string {
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export class PhotoTooLargeError extends Error {
  constructor(public bytes: number) {
    super(`This photo is ${formatMB(bytes)}. Photos must be 5 MB or smaller.`);
  }
}

/** Copies a picked photo into app storage and returns its saved file name. */
export async function savePhoto(
  placeId: string,
  sourceUri: string,
  knownSize?: number,
): Promise<string> {
  const source = new File(sourceUri);
  const size = knownSize ?? source.size;
  if (size > MAX_PHOTO_BYTES) {
    throw new PhotoTooLargeError(size);
  }
  const dir = placeDir(placeId);
  if (!dir.exists) dir.create({ intermediates: true });
  const ext = source.extension || '.jpg';
  const fileName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}${ext}`;
  await source.copy(new File(dir, fileName));
  return fileName;
}

export function deletePhoto(placeId: string, fileName: string): void {
  const file = new File(placeDir(placeId), fileName);
  if (file.exists) file.delete();
}

export function deleteAllPhotos(placeId: string): void {
  const dir = placeDir(placeId);
  if (dir.exists) dir.delete();
}
