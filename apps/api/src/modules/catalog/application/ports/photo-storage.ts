// Object storage for photo files; every call is bounded, and a failure or a timeout
// throws StorageUnavailableError.
export abstract class PhotoStorage {
  abstract put(key: string, bytes: Uint8Array, contentType: string): Promise<void>;

  abstract delete(key: string): Promise<void>;
}
