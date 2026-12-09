import React, { FC } from 'react';
import { graphql, PageProps } from 'gatsby';
import {
  ContentfulRichTextGatsbyReference,
  RenderRichTextData,
} from 'gatsby-source-contentful/rich-text';
import { BlogPostPage, BlogAttachmentDto } from '@app/containers/BlogPostPage';
import { Layout, Seo } from '@app/components/Layout';
import { BREADCRUMBS, JsonLd, articleSchema } from '@app/components/StructuredData';
import { SITE_URL } from '@app/components/StructuredData/constants';

interface DataProps {
  contentfulBlogPost: {
    industry: string;
    author: string;
    date: string;
    isoDate: string;
    updatedAt: string;
    articleBody: RenderRichTextData<ContentfulRichTextGatsbyReference>;
    title?: {
      title: string;
    };
    seoTitle?: string;
    seoDescription?: string;
    featuredImage?: {
      file: {
        url: string;
      };
    };
    attachments?: BlogAttachmentDto[];
  };
}

const BlogPostTemplate: FC<PageProps<DataProps>> = ({ data }) => {
  const { industry, title, author, date, articleBody, attachments } = data.contentfulBlogPost;

  return (
    <Layout>
      <BlogPostPage {...{ industry, title, author, date, articleBody, attachments }} />
    </Layout>
  );
};

// eslint-disable-next-line import/no-default-export
export default BlogPostTemplate;

export const pageQuery = graphql`
  query BlogPostBySlug($slug: String!) {
    contentfulBlogPost(slug: { eq: $slug }) {
      id
      slug
      industry
      title {
        title
      }
      seoTitle
      seoDescription
      featuredImage {
        file {
          url
        }
      }
      date(formatString: "MMMM D, YYYY")
      isoDate: date(formatString: "YYYY-MM-DD")
      updatedAt(formatString: "YYYY-MM-DD")
      author
      attachments {
        contentful_id
        title
        description
        file {
          url
          fileName
          contentType
          details {
            size
          }
        }
      }
      articleBody {
        raw
        references {
          ... on ContentfulAsset {
            contentful_id
            __typename
            gatsbyImageData
            title
            description
            file {
              url
              fileName
              contentType
              details {
                size
              }
            }
          }
        }
      }
    }
  }
`;

export const Head = ({ data, location }) => {
  const { title, seoTitle, seoDescription, featuredImage, author, isoDate, updatedAt } =
    data.contentfulBlogPost;
  const articleTitle = seoTitle ?? title?.title ?? '';
  const url = `${SITE_URL}${location.pathname}`;

  return (
    <>
      <Seo
        title={articleTitle}
        description={seoDescription}
        previewImage={featuredImage?.file?.url}
        breadcrumbs={[
          BREADCRUMBS.home,
          BREADCRUMBS.blog,
          { name: articleTitle, path: location.pathname },
        ]}
      />
      <JsonLd
        data={articleSchema({
          headline: articleTitle,
          image: featuredImage?.file?.url,
          datePublished: isoDate,
          dateModified: updatedAt,
          author,
          description: seoDescription,
          url,
        })}
      />
    </>
  );
};
