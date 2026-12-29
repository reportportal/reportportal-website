import React, { FC, Fragment } from 'react';
import { Link } from '@app/components/Link';

const LINK_PATTERN = /\[([^\]]+)\]\(([^)]+)\)/g;

interface InlineTextProps {
  text: string;
  linkClassName?: string;
}

/**
 * Renders plain text from the pricing data, turning Markdown-style links
 * `[text](href)` into `Link` components. The data stays Markdown-friendly, so
 * the same strings can be published for AI agents without changes.
 */
export const InlineText: FC<InlineTextProps> = ({ text, linkClassName }) => {
  const parts: (string | { label: string; href: string })[] = [];
  let lastIndex = 0;

  text.replace(LINK_PATTERN, (match, label: string, href: string, offset: number) => {
    parts.push(text.slice(lastIndex, offset), { label, href });
    lastIndex = offset + match.length;

    return match;
  });
  parts.push(text.slice(lastIndex));

  return (
    <>
      {parts.map((part, index) =>
        typeof part === 'string' ? (
          // eslint-disable-next-line react/no-array-index-key
          <Fragment key={index}>{part}</Fragment>
        ) : (
          // eslint-disable-next-line react/no-array-index-key
          <Link key={index} to={part.href} className={linkClassName}>
            {part.label}
          </Link>
        ),
      )}
    </>
  );
};
