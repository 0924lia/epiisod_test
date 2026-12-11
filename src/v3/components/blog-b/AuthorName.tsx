import FillImg from '../why-b/FillImg';
import type { Author } from './posts';

/** Figma: Avatar + Name (S, Ink, no chevron): the author's 32 photo and their name */
export default function AuthorName({ author }: { author: Author }) {
  return (
    <span className="v3-author">
      <span className="v3-author__avatar" aria-hidden>
        <FillImg src={author.photo} crop={author.crop} />
      </span>
      <span className="v3-author__name">{author.name}</span>
    </span>
  );
}
