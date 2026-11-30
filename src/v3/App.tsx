// Tokens and base styles first, so component styles can override the shared atoms
import './styles/tokens.css';
import './styles/base.css';
import HomePage from './pages/HomePage';

/** Version 3's pages (new brand), under /v3. Only the homepage so far. */
export default function App() {
  return <HomePage />;
}
