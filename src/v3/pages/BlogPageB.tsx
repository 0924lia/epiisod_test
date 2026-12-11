import { useEffect } from 'react';
import Footer from '../components/Footer';
import Nav from '../components/Nav';
import BlogHero from '../components/blog-b/BlogHero';
import BlogList from '../components/blog-b/BlogList';
import '../components/why-b/WhyB.css';

/**
 * Blogs, version B (Figma EPIISOD 2.0: epiisod-life@epiisod-blogs, 225:13461), to go with
 * the homepage at /v3/home-b. The featured posts, then "Good reads" with search, filters
 * and pagination, and the E-mark footer.
 */
export default function BlogPageB() {
  useEffect(() => {
    document.title = 'Blogs | EPIISOD';
  }, []);

  return (
    <>
      <Nav />
      <main className="v3-blogb">
        <BlogHero />
        <BlogList />
        <Footer variant="mark" />
      </main>
    </>
  );
}
