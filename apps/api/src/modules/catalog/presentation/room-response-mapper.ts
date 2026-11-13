import type { EnvironmentVariables } from '../../../config/environment-variables.js';
import type { RoomDetailsView, RoomPhotoView, RoomSummaryView } from '../application/room-view.js';

import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

import { RoomDetailsResponse, RoomPhotoResponse, RoomSummaryResponse } from './room.response.js';

import { MoneyResponse } from '../../../infrastructure/http/money.response.js';

@Injectable()
export class RoomResponseMapper {
  constructor(private readonly config: ConfigService<EnvironmentVariables, true>) {}

  toSummary(view: RoomSummaryView): RoomSummaryResponse {
    return {
      id: view.id,
      number: view.number,
      category: view.category,
      nightlyPrice: MoneyResponse.from(view.nightlyPrice),
      capacity: view.capacity,
      beds: view.beds,
      amenities: [...view.amenities],
      firstPhoto: view.firstPhoto === null ? null : this.toPhoto(view.firstPhoto),
      onSale: view.onSale,
    };
  }

  toDetails(view: RoomDetailsView): RoomDetailsResponse {
    return {
      id: view.id,
      number: view.number,
      category: view.category,
      nightlyPrice: MoneyResponse.from(view.nightlyPrice),
      capacity: view.capacity,
      beds: view.beds,
      amenities: [...view.amenities],
      onSale: view.onSale,
      description: view.description,
      photos: view.photos.map((photo) => this.toPhoto(photo)),
    };
  }

  toPhoto(photo: RoomPhotoView): RoomPhotoResponse {
    const baseUrl = this.config.get('PHOTO_PUBLIC_BASE_URL', { infer: true });
    return { id: photo.id, url: `${baseUrl}/${photo.storageKey}` };
  }
}
