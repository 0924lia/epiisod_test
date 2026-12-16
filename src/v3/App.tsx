// Tokens and base styles first, so component styles can override the shared atoms
import './styles/tokens.css';
import './styles/base.css';
import HomePage from './pages/HomePage';
import HomePageB from './pages/HomePageB';
import PropertyPage from './pages/PropertyPage';
import WhyPage from './pages/WhyPage';
import WhyPageB from './pages/WhyPageB';
import AboutPageB from './pages/AboutPageB';
import BlogPageB from './pages/BlogPageB';
import BlogPostPageB from './pages/BlogPostPageB';
import PromotionsPageB from './pages/PromotionsPageB';
import PromoDetailPageB from './pages/PromoDetailPageB';
import PropertyPageB from './pages/PropertyPageB';
import RoomPageB from './pages/RoomPageB';
import ContactPageB from './pages/ContactPageB';
import FaqsPageB from './pages/FaqsPageB';
import FindRoomsPageB from './pages/FindRoomsPageB';

const PAGES: Record<string, () => JSX.Element> = {
  // The homepage's second version (Figma 148:9913), to compare with /v3
  '/v3/home-b': HomePageB,
  // Why EPIISOD to go with it (Figma 188:9860)
  '/v3/home-b/why-epiisod': WhyPageB,
  '/v3/home-b/about': AboutPageB,
  '/v3/home-b/blogs': BlogPageB,
  '/v3/home-b/promotions': PromotionsPageB,
  '/v3/home-b/contact': ContactPageB,
  '/v3/home-b/faqs': FaqsPageB,
  '/v3/home-b/find-a-room': FindRoomsPageB,
  '/v3/home-b/locations/macquarie-park': PropertyPageB,
  '/v3/why-epiisod': WhyPage,
  '/v3/locations/macquarie-park': PropertyPage,
};

/** Version 3's pages (new brand), under /v3; any other /v3 path shows the homepage. */
export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '');
  // Blog posts: /v3/home-b/blogs/<post>; offers: /v3/home-b/promotions/<offer>; rooms: /v3/home-b/locations/macquarie-park/rooms/<room>
  const Page =
    PAGES[path] ??
    (path.startsWith('/v3/home-b/blogs/')
      ? BlogPostPageB
      : path.startsWith('/v3/home-b/promotions/')
        ? PromoDetailPageB
        : path.startsWith('/v3/home-b/locations/macquarie-park/rooms/')
          ? RoomPageB
          : HomePage);
  return <Page />;
}
