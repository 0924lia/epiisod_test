import { useEffect } from 'react';
import Footer from '../components/Footer';
import Nav from '../components/Nav';
import BlogArticle from '../components/blog-b/BlogArticle';
import RelatedBlogs from '../components/blog-b/RelatedBlogs';
import { findPost } from '../components/blog-b/posts';
import '../components/blog-b/Blog.css';
import '../components/why-b/WhyB.css';

/**
 * A blog post, version B (Figma EPIISOD 2.0: epiisod-life@epiisod-blog-detail, 226:15757),
 * at /v3/home-b/blogs/<post>. The article with its contents and share links, related
 * blogs and the E-mark footer.
 */
export default function BlogPostPageB() {
  const slug = window.location.pathname.replace(/\/+$/, '').split('/').pop() ?? '';
  const post = findPost(slug);

  useEffect(() => {
    document.title = `${post ? post.title : 'Post not found'} | EPIISOD Blogs`;
  }, [post]);

  return (
    <>
      <Nav />
      <main className="v3-blogb v3-blogb--post">
        {post ? (
          <>
            <BlogArticle key={slug} post={post} />
            <RelatedBlogs post={post} />
          </>
        ) : (
          <section className="v3-article v3-section">
            <div className="v3-page v3-article__missing">
              <h1 className="type-h3 type-serif">We couldn’t find that post.</h1>
              <a className="btn btn--primary" href="/v3/home-b/blogs">
                See all blogs
              </a>
            </div>
          </section>
        )}
        <Footer variant="mark" />
      </main>
    </>
  );
}
