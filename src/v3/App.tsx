// Tokens and base styles first, so component styles can override the shared atoms
import './styles/tokens.css';
import './styles/base.css';
import HomePage from './pages/HomePage';
import PropertyPage from './pages/PropertyPage';
import WhyPage from './pages/WhyPage';

const PAGES: Record<string, () => JSX.Element> = {
  '/v3/why-epiisod': WhyPage,
  '/v3/locations/macquarie-park': PropertyPage,
};

/** Version 3's pages (new brand), under /v3; any other /v3 path shows the homepage. */
export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '');
  const Page = PAGES[path] ?? HomePage;
  return <Page />;
}
