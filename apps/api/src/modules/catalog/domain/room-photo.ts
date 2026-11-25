export type RoomPhotoValues = {
  id: string;
  storageKey: string;
  createdAt: Date;
  position: number;
};

// A photo's values before the room gives it a place in its list.
export type RoomPhotoDraft = Omit<RoomPhotoValues, 'position'>;

// A stored picture of a room; the file lives in object storage under the key.
export class RoomPhoto {
  private constructor(private readonly values: RoomPhotoValues) {}

  static restore(values: RoomPhotoValues): RoomPhoto {
    return new RoomPhoto({ ...values });
  }

  get id(): string {
    return this.values.id;
  }

  get storageKey(): string {
    return this.values.storageKey;
  }

  get createdAt(): Date {
    return this.values.createdAt;
  }

  // The place in the room's photo list, counted from 0; gaps are allowed.
  get position(): number {
    return this.values.position;
  }

  withPosition(position: number): RoomPhoto {
    return new RoomPhoto({ ...this.values, position });
  }
}
