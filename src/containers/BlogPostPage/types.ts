/* eslint-disable camelcase */
export interface BlogAttachmentDto {
  contentful_id: string;
  title?: string;
  description?: string;
  file?: {
    url: string;
    fileName?: string;
    contentType?: string;
    details?: {
      size?: number;
    };
  };
}
