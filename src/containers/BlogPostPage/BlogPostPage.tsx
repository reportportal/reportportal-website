import React, { FC, MouseEvent } from 'react';
import {
  ContentfulRichTextGatsbyReference,
  renderRichText,
  RenderRichTextData,
} from 'gatsby-source-contentful/rich-text';
import { Link } from '@app/components/Link';
import { SubscriptionBanner } from '@app/components/SubscriptionBanner';
import { useHighlight } from '@app/hooks/useHighlight';

import 'highlight.js/styles/base16/atelier-cave-light.css';

import ArrowLeft from './icons/arrow-left.svg';
import User from './icons/user.svg';
import Calendar from './icons/calendar.svg';
import { OPTIONS } from './constants';
import { BlogPostAttachments } from './BlogPostAttachments';
import { BlogAttachmentDto } from './types';

import './BlogPostPage.scss';

interface BlogPostPageProps {
  author: string;
  articleBody: RenderRichTextData<ContentfulRichTextGatsbyReference>;
  date: string;
  industry: string;
  title?: {
    title: string;
  };
  attachments?: BlogAttachmentDto[] | null;
}

const isFromBlogList = (): boolean => {
  if (typeof window === 'undefined') {
    return false;
  }

  const prev = window.prevLocation;
  const path = (prev?.pathname ?? '').replace(/\/$/, '') || '/';
  return path === '/blog';
};

export const BlogPostPage: FC<BlogPostPageProps> = ({
  industry,
  title,
  author,
  date,
  articleBody,
  attachments,
}) => {
  useHighlight();

  const handleBackClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    if (isFromBlogList()) {
      event.preventDefault();
      window.history.back();
    }
  };

  return (
    <>
      <div className="blog-post-page">
        <div className="blog-post-page__head">
          <p className="blog-post-page__industry">{industry}</p>
          <h1 className="blog-post-page__title">{title?.title}</h1>
          <div className="blog-post-page__info">
            <Link
              className="btn btn--white btn--large back-to-blog"
              to="/blog/"
              onClick={handleBackClick}
            >
              <img src={ArrowLeft} alt="" aria-hidden="true" />
              Back to blog
            </Link>
            <div className="blog-post-page__info-aside">
              <div className="button-with-icon">
                <img className="button-with-icon__image" src={User} alt="user" />
                <span className="button-with-icon__text">{author}</span>
              </div>
              <div className="button-with-icon">
                <img className="button-with-icon__image" src={Calendar} alt="calendar" />
                <span className="button-with-icon__text">{date}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="blog-post-page__container container">
        {articleBody?.raw && renderRichText(articleBody, OPTIONS)}
        {Boolean(attachments?.length) && <BlogPostAttachments attachments={attachments!} />}
      </div>
      <SubscriptionBanner />
    </>
  );
};
