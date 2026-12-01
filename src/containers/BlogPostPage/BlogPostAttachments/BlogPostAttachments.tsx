import React, { FC } from 'react';
import { Link } from '@app/components/Link';
import DownloadIcon from '@app/svg/download.inline.svg';

import { BlogAttachmentDto } from '../types';
import { formatFileSize, getFileExtension, getDownloadFileName, getDownloadUrl } from './utils';

import './BlogPostAttachments.scss';

export interface BlogPostAttachmentsProps {
  attachments: BlogAttachmentDto[];
}

export const BlogPostAttachments: FC<BlogPostAttachmentsProps> = ({ attachments }) => {
  if (!attachments || attachments.length === 0) {
    return null;
  }

  return (
    <section className="blog-post-attachments" aria-labelledby="blog-post-attachments-title">
      <h3 id="blog-post-attachments-title" className="blog-post-attachments__title">
        Attachments
      </h3>
      <div className="blog-post-attachments__list">
        {attachments.map(attachment => {
          const { contentful_id: id, title, description, file } = attachment;
          const fileName = file?.fileName || '';
          const ext = getFileExtension(fileName, file?.contentType);
          const downloadFileName = getDownloadFileName(title || description, fileName);
          const downloadUrl = getDownloadUrl(file?.url, downloadFileName);

          if (!downloadUrl) {
            return null;
          }

          const fallbackName = ext !== 'FILE' ? `${ext} Attachment` : 'Attachment';
          const displayName = title || description || fileName || fallbackName;
          const size = formatFileSize(file?.details?.size);
          const metaParts = [ext, size].filter(Boolean).join(' • ');

          return (
            <Link
              key={id}
              to={downloadUrl}
              download={downloadFileName}
              target="_blank"
              className="blog-post-attachments__item"
            >
              <div className="blog-post-attachments__item-badge" aria-hidden="true">
                <span className="blog-post-attachments__item-ext">{ext}</span>
              </div>
              <div className="blog-post-attachments__item-content">
                <span className="blog-post-attachments__item-name" title={displayName}>
                  {displayName}
                </span>
                {Boolean(metaParts) && (
                  <span className="blog-post-attachments__item-meta">{metaParts}</span>
                )}
              </div>
              <div className="blog-post-attachments__item-action" aria-hidden="true">
                <DownloadIcon className="blog-post-attachments__item-download-icon" />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
};
