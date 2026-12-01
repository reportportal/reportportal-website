/* eslint-disable react/no-multi-comp */
import React from 'react';
import { GatsbyImage } from 'gatsby-plugin-image';
import { BLOCKS, INLINES, MARKS } from '@contentful/rich-text-types';
import { Link } from '@app/components/Link';
import { CopyToClipboardButton } from '@app/components/CopyToClipboardButton';
import DownloadIcon from '@app/svg/download.inline.svg';

import { getDownloadFileName, getDownloadUrl } from './BlogPostAttachments/utils';

export const OPTIONS = {
  renderMark: {
    [MARKS.BOLD]: text => <strong className="blog-post-page__bold-text">{text}</strong>,
    [MARKS.CODE]: text => (
      <pre>
        <code>{text}</code>
        <CopyToClipboardButton text={text} />
      </pre>
    ),
  },
  renderNode: {
    [BLOCKS.EMBEDDED_ASSET]: node => {
      const target = node.data?.target;
      if (!target) {
        return null;
      }

      const { gatsbyImageData, description, title, file } = target;

      if (gatsbyImageData) {
        return (
          <div className="blog-post-page__gatsby-image">
            <GatsbyImage image={gatsbyImageData} alt={description || title || ''} />
          </div>
        );
      }

      const fileName = file?.fileName || '';
      const downloadFileName = getDownloadFileName(title || description, fileName);
      const downloadUrl = getDownloadUrl(file?.url, downloadFileName);
      const displayName = title || description || fileName || 'Download attachment';

      if (!downloadUrl) {
        return null;
      }

      return (
        <div className="blog-post-page__embedded-file">
          <Link
            to={downloadUrl}
            download={downloadFileName}
            target="_blank"
            className="blog-post-page__file-link"
          >
            <DownloadIcon className="blog-post-page__file-link-icon" />
            <span>{displayName}</span>
          </Link>
        </div>
      );
    },
    [INLINES.ASSET_HYPERLINK]: (node, children) => {
      const target = node.data?.target;
      const fileName = target?.file?.fileName || '';
      const downloadFileName = getDownloadFileName(target?.title || target?.description, fileName);
      const downloadUrl = getDownloadUrl(target?.file?.url, downloadFileName);

      return (
        <Link
          to={downloadUrl}
          download={downloadFileName}
          target="_blank"
          className="blog-post-page__hyperlink"
        >
          {children || target?.title || target?.file?.fileName || 'Download attachment'}
        </Link>
      );
    },
    [BLOCKS.HEADING_2]: (node, children) => (
      <h2 className="blog-post-page__second-heading">{children}</h2>
    ),
    [BLOCKS.HEADING_4]: (node, children) => (
      <h4 className="blog-post-page__forth-heading">{children}</h4>
    ),
    [BLOCKS.PARAGRAPH]: (node, children) => {
      const isCodeBlock =
        children?.[0]?.type === 'pre' && children?.[0]?.props?.children?.[0]?.type === 'code';

      if (children?.[0].startsWith?.('blueBg')) {
        children[0] = children[0].replace('blueBg ', '');

        return <p className="blog-post-page__colorful-paragraph">{children}</p>;
      }

      if (isCodeBlock) {
        return <div className="blog-post-page__code-block">{children}</div>;
      }

      return <p className="blog-post-page__paragraph">{children}</p>;
    },
    [BLOCKS.OL_LIST]: (node, children) => <ol className="blog-post-page__ol">{children}</ol>,
    [BLOCKS.UL_LIST]: (node, children) => <ul className="blog-post-page__ul">{children}</ul>,
    [BLOCKS.QUOTE]: (node, children) => (
      <blockquote className="blog-post-page__blockquote">{children}</blockquote>
    ),
    [INLINES.HYPERLINK]: (node, children) => (
      <Link to={node.data.uri} className="blog-post-page__hyperlink">
        {children}
      </Link>
    ),
    [BLOCKS.TABLE]: (node, children) => (
      <table className="blog-post-page__table">
        <tbody>{children}</tbody>
      </table>
    ),
    [BLOCKS.TABLE_ROW]: (node, children) => (
      <tr className="blog-post-page__table-row">{children}</tr>
    ),
    [BLOCKS.TABLE_HEADER_CELL]: (node, children) => (
      <th className="blog-post-page__table-header-cell">{children}</th>
    ),
    [BLOCKS.TABLE_CELL]: (node, children) => (
      <td className="blog-post-page__table-cell">{children}</td>
    ),
  },
};
