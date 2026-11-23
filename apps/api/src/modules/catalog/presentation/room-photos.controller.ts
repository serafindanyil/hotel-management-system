import type { CallerIdentity } from '../../identity/index.js';

import {
  Body,
  Controller,
  Delete,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Post,
  Put,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiBody,
  ApiConflictResponse,
  ApiConsumes,
  ApiCreatedResponse,
  ApiForbiddenResponse,
  ApiNoContentResponse,
  ApiOkResponse,
  ApiNotFoundResponse,
  ApiServiceUnavailableResponse,
  ApiUnauthorizedResponse,
  ApiUnprocessableEntityResponse,
} from '@nestjs/swagger';

import { CurrentIdentity, Roles } from '../../identity/index.js';

import { MAX_PHOTO_BYTES } from '../application/room-vocabulary.js';
import { RoomService } from '../application/room.service.js';
import { PhotoTooLargeInterceptor } from './photo-too-large.interceptor.js';
import { RequiredFilePipe } from './required-file.pipe.js';
import { RoomResponseMapper } from './room-response-mapper.js';
import { ReorderPhotosRequest } from './reorder-photos.request.js';
import { RoomPhotoResponse } from './room.response.js';
import { UploadPhotoRequest } from './upload-photo.request.js';

import { errorReply } from '../../../shared/error-reply.js';

const FILE_FIELD = 'file';

// The parts of the parsed upload that the controller reads; the parser keeps the file in memory.
type UploadedPhoto = { buffer: Uint8Array; mimetype: string };

@Controller('rooms/:roomId/photos')
@Roles('MANAGER')
@ApiBearerAuth()
@ApiUnauthorizedResponse(errorReply('Missing or invalid token, or the user is not synced.'))
@ApiForbiddenResponse(errorReply('The caller is not a manager.'))
export class RoomPhotosController {
  constructor(
    private readonly rooms: RoomService,
    private readonly mapper: RoomResponseMapper,
  ) {}

  @Post()
  @UseInterceptors(
    PhotoTooLargeInterceptor,
    FileInterceptor(FILE_FIELD, { limits: { fileSize: MAX_PHOTO_BYTES, files: 1 } }),
  )
  @ApiConsumes('multipart/form-data')
  @ApiBody({ type: UploadPhotoRequest })
  @ApiCreatedResponse({ type: RoomPhotoResponse, description: 'The stored photo, the room\'s last.' })
  @ApiBadRequestResponse(errorReply('The room id is not a UUID, or the file field is missing.'))
  @ApiNotFoundResponse(errorReply('No such room.'))
  @ApiUnprocessableEntityResponse(
    errorReply('The file is over 5 MB, is not declared as JPEG, PNG or WebP, or the room has 10 photos.'),
  )
  @ApiServiceUnavailableResponse(errorReply('The photo storage did not answer within 10 seconds.'))
  async upload(
    @Param('roomId', ParseUUIDPipe) roomId: string,
    @UploadedFile(new RequiredFilePipe<UploadedPhoto>(FILE_FIELD)) file: UploadedPhoto,
    @CurrentIdentity() caller: CallerIdentity,
  ): Promise<RoomPhotoResponse> {
    const photo = await this.rooms.addPhoto(roomId, { bytes: file.buffer, mimeType: file.mimetype }, caller.userId);
    return this.mapper.toPhoto(photo);
  }

  @Put('order')
  @ApiOkResponse({ type: RoomPhotoResponse, isArray: true, description: 'The room\'s photos in the stored order.' })
  @ApiBadRequestResponse(
    errorReply('The room id is not a UUID, or photoIds is missing, empty, over 10, repeated or holds a non-UUID.'),
  )
  @ApiNotFoundResponse(errorReply('No such room.'))
  @ApiConflictResponse(errorReply('The ids are not exactly the room\'s photos; nothing is written.'))
  async reorder(
    @Param('roomId', ParseUUIDPipe) roomId: string,
    @Body() body: ReorderPhotosRequest,
    @CurrentIdentity() caller: CallerIdentity,
  ): Promise<RoomPhotoResponse[]> {
    const photos = await this.rooms.reorderPhotos(roomId, body.photoIds, caller.userId);
    return photos.map((photo) => this.mapper.toPhoto(photo));
  }

  @Delete(':photoId')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiNoContentResponse({ description: 'The photo is detached; its file is deleted, or logged as left behind.' })
  @ApiBadRequestResponse(errorReply('An id is not a UUID.'))
  @ApiNotFoundResponse(errorReply('No such room, or the room has no such photo.'))
  async remove(
    @Param('roomId', ParseUUIDPipe) roomId: string,
    @Param('photoId', ParseUUIDPipe) photoId: string,
    @CurrentIdentity() caller: CallerIdentity,
  ): Promise<void> {
    await this.rooms.removePhoto(roomId, photoId, caller.userId);
  }
}
