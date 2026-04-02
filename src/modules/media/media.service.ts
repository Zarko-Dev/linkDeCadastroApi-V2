import { BadRequestException, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class MediaService {
  private readonly allowedContentTypes: Set<string>;
  private readonly maxContentLength: number;
  private readonly keyPrefix: string;

  constructor(private readonly configService: ConfigService) {
    this.allowedContentTypes = new Set(
      (this.configService.get<string>('S3_ALLOWED_CONTENT_TYPES') ||
        'image/jpeg,image/png,image/webp,video/mp4,application/pdf')
        .split(',')
        .map((value) => value.trim())
        .filter(Boolean),
    );
    this.maxContentLength = Number(
      this.configService.get<string>('S3_MAX_UPLOAD_BYTES') || 30 * 1024 * 1024,
    );
    this.keyPrefix =
      this.configService.get<string>('S3_UPLOAD_KEY_PREFIX') || 'uploads';
  }

  createPresign(
    filename: string,
    contentType: string,
    contentLength?: number,
  ) {
    const safeName = this.sanitizeFilename(filename);

    if (!safeName) {
      throw new BadRequestException('Nome de arquivo inválido.');
    }

    if (!this.allowedContentTypes.has(contentType)) {
      throw new BadRequestException('Tipo de arquivo não permitido.');
    }

    if (
      typeof contentLength === 'number' &&
      (contentLength <= 0 || contentLength > this.maxContentLength)
    ) {
      throw new BadRequestException(
        'Tamanho do arquivo fora da política permitida.',
      );
    }

    const storageKey = `${this.keyPrefix}/${new Date().getUTCFullYear()}/${safeName}`;

    return {
      message: 'Presign preparado para V2',
      uploadUrl: `https://s3.local/upload/${encodeURIComponent(storageKey)}`,
      storageKey,
      filename: safeName,
      contentType,
      maxContentLength: this.maxContentLength,
      method: 'PUT',
      expiresIn: 300,
    };
  }

  private sanitizeFilename(filename: string) {
    return filename
      .trim()
      .replace(/[^a-zA-Z0-9._-]+/g, '-')
      .replace(/-+/g, '-')
      .slice(0, 120);
  }
}
