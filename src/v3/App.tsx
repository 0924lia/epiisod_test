// Tokens and base styles first, so component styles can override the shared atoms
import './styles/tokens.css';
import './styles/base.css';
import HomePage from './pages/HomePage';
import HomePageB from './pages/HomePageB';
import PropertyPage from './pages/PropertyPage';
import WhyPage from './pages/WhyPage';
import WhyPageB from './pages/WhyPageB';
import AboutPageB from './pages/AboutPageB';

const PAGES: Record<string, () => JSX.Element> = {
  // The homepage's second version (Figma 148:9913), to compare with /v3
  '/v3/home-b': HomePageB,
  // Why EPIISOD to go with it (Figma 188:9860)
  '/v3/home-b/why-epiisod': WhyPageB,
  '/v3/home-b/about': AboutPageB,
  '/v3/why-epiisod': WhyPage,
  '/v3/locations/macquarie-park': PropertyPage,
};

/** Version 3's pages (new brand), under /v3; any other /v3 path shows the homepage. */
export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '');
  const Page = PAGES[path] ?? HomePage;
  return <Page />;
}
