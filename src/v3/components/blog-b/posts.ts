import featured from '../../assets/blog-b/featured.jpg';
import p1 from '../../assets/blog-b/post-1.jpg';
import p2 from '../../assets/blog-b/post-2.jpg';
import p3 from '../../assets/blog-b/post-3.jpg';
import p4 from '../../assets/blog-b/post-4.jpg';
import p5 from '../../assets/blog-b/post-5.jpg';
import p6 from '../../assets/blog-b/post-6.jpg';
import p7 from '../../assets/blog-b/post-7.jpg';
import p8 from '../../assets/blog-b/post-8.jpg';
import p9 from '../../assets/blog-b/post-9.jpg';
import p10 from '../../assets/blog-b/post-10.jpg';
import alexPhoto from '../../assets/blog-b/avatar.jpg';
import jordanPhoto from '../../assets/blog-b/author-jordan.jpg';
import rileyPhoto from '../../assets/blog-b/author-riley.jpg';
import samPhoto from '../../assets/blog-b/author-sam.jpg';
import type { Crop } from '../why-b/FillImg';
import { ARTICLES } from './articles';

export type Audience = 'parents' | 'students';

export const CATEGORIES = ['Study', 'City life', 'Wellbeing', 'Moving in', 'Food', 'Explore', 'Money', 'Safety'] as const;
export type Category = (typeof CATEGORIES)[number];

/** Who wrote it, with their photo (Alex's placed in its circle as in Figma) */
export type Author = { name: string; photo: string; crop?: Crop };

export type Post = {
  title: string;
  description: string;
  /** ISO date */
  date: string;
  audience: Audience;
  category: Category;
  author: Author;
  image: string;
  /** Which part of the photo stays in view as it covers its frame (as placed in Figma) */
  position?: string;
  /** The article itself, when it lives with the post (the rest are in articles.ts) */
  body?: ArticleSection[];
  /** The photo between the third and fourth sections */
  inline?: { image: string; position?: string };
};

export type ArticleSection = { title: string; paragraphs: string[] };

const ALEX: Author = { name: 'Alex Morgan', photo: alexPhoto, crop: [344.83, 460.83, -150, -119.82] };
const JORDAN: Author = { name: 'Jordan Lee', photo: jordanPhoto };
const SAM: Author = { name: 'Sam Patel', photo: samPhoto };
const RILEY: Author = { name: 'Riley Chen', photo: rileyPhoto };

/** The four featured in the hero, newest first */
export const FEATURED: Post[] = [
  {
    title: 'How to find your study spot in Sydney',
    description:
      'From quiet library corners to cafés that don’t mind you staying for three flat whites, here’s where our residents get their best work done – and what to order while you’re there.',
    date: '2026-12-09',
    audience: 'students',
    category: 'Study',
    author: ALEX,
    image: featured,
    position: 'center 42.6%',
    inline: { image: p8, position: 'center 40.5%' },
    body: [
      {
        title: 'Start with what you need',
        paragraphs: [
          'Before you pick a spot, think about the work. Reading for a seminar, writing an essay and revising with friends all need different things: quiet, a big table, a plug socket, or somewhere you can talk without getting looks. Knowing what you need before you leave saves a lot of wandering between half-full cafés with a heavy bag.',
          'Most residents end up with two or three favourites and choose between them by the day. A quiet morning spot for deep work, a livelier café for the afternoon, and a room at home for late nights.',
        ],
      },
      {
        title: 'Libraries worth the trip',
        paragraphs: [
          'University libraries are the obvious start, and for good reason: long hours, fast Wi-Fi and silent floors when you need them. Book a group room in advance during exam season, as they go quickly. Most have printers, bookable rooms and staff who can help you find exactly the right source.',
          'Don’t forget the city’s public libraries. They’re open to everyone, often far less crowded, and many have reading rooms with views that make a long afternoon go faster.',
        ],
      },
      {
        title: 'Cafés that welcome laptops',
        paragraphs: [
          'The best study cafés have space between tables, a few power points and staff who don’t mind you ordering a second coffee instead of leaving. Go mid-morning or mid-afternoon to miss the rush. Look for places with a long communal table – they’re usually the most relaxed about laptops.',
          'A good rule: buy something every couple of hours, keep your things to one seat, and move on when it gets busy. You’ll be welcome back next time.',
        ],
      },
      {
        title: 'Studying on the move',
        paragraphs: [
          'A train ride can be some of your most focused time. Download your readings before you leave, put your headphones in and use the journey for the tasks that don’t need Wi-Fi: reading, planning and notes. Many residents say their commute is when they get their reading done.',
          'Keep a small kit in your bag – charger, earphones, a notebook – so any spare half hour becomes study time.',
        ],
      },
      {
        title: 'Your study spot at home',
        paragraphs: [
          'At EPIISOD, the study rooms and lounges are open around the clock, so there’s always a desk when the cafés close. Your room has its own desk too, for when you want the door shut. Bring a lamp and a comfortable chair cushion and it becomes the best study spot of all.',
          'Whatever you choose, make it a habit. Sitting down in the same place at the same time each day makes it easier to get started – which is usually the hardest part.',
        ],
      },
    ],
  },
  {
    title: 'What to pack for your first semester',
    description:
      'Your room comes furnished, so leave the kettle at home. A simple list of what to bring, what to buy when you land, and what you can borrow from the building.',
    date: '2026-12-04',
    audience: 'parents',
    category: 'Moving in',
    author: JORDAN,
    image: p4,
  },
  {
    title: 'Weekend walks within an hour of home',
    description:
      'Coastal paths, bushland loops and harbour views you can reach by train or bus – no car needed. Pack a snack and pick one for this Saturday.',
    date: '2026-11-28',
    audience: 'students',
    category: 'Explore',
    author: SAM,
    image: p5,
    position: 'left center',
  },
  {
    title: 'Staying in touch when they move away',
    description:
      'Calls, care packages and knowing when to give them space. Parents who’ve been there share what helped them – and their students – through the first few months.',
    date: '2026-11-20',
    audience: 'parents',
    category: 'Wellbeing',
    author: RILEY,
    image: p2,
    position: 'center top',
  },
];

/** The list under "Good reads", newest first */
export const POSTS: Post[] = [
  {
    title: 'A parent’s guide to the first week',
    description:
      'What happens on move-in day, who to call if something’s not right, and how the community team helps new residents settle in from the moment they arrive.',
    date: '2026-12-01',
    audience: 'parents',
    category: 'Moving in',
    author: JORDAN,
    image: p1,
  },
  {
    title: 'Making friends in a new city',
    description:
      'Say yes to the building events, find your floor’s group chat and don’t underestimate the shared kitchen. Small ways to turn neighbours into friends.',
    date: '2026-11-29',
    audience: 'students',
    category: 'City life',
    author: ALEX,
    image: p2,
    position: 'center top',
  },
  {
    title: 'Picnic spots our residents love',
    description:
      'Grab a blanket and a few friends. Our favourite parks and lawns close to home, with the best ones for sunsets, shade and a quick game of frisbee.',
    date: '2026-11-26',
    audience: 'parents',
    category: 'Explore',
    author: SAM,
    image: p3,
  },
  {
    title: 'How to beat the mid-semester slump',
    description:
      'When the readings pile up and the motivation runs out. Simple routines for sleep, study and rest that help you get through to the break.',
    date: '2026-11-22',
    audience: 'students',
    category: 'Wellbeing',
    author: RILEY,
    image: p4,
  },
  {
    title: 'Is it safe to explore on my own?',
    description:
      'Sensible tips for getting around: planning your route home, sharing your location and the apps that help. For students exploring and parents who worry.',
    date: '2026-11-18',
    audience: 'parents',
    category: 'Safety',
    author: JORDAN,
    image: p5,
    position: 'left center',
  },
  {
    title: 'Graduation season: what comes next',
    description:
      'Finishing up, staying on or moving out. What to sort before the ceremony, and how to make the most of your final months in the building.',
    date: '2026-11-14',
    audience: 'students',
    category: 'Study',
    author: ALEX,
    image: p6,
  },
  {
    title: 'Road trips on a student budget',
    description:
      'Splitting the car, the fuel and the snacks. How a few residents planned a weekend down the coast for less than a week of takeaway.',
    date: '2026-11-10',
    audience: 'students',
    category: 'Money',
    author: SAM,
    image: p7,
  },
  {
    title: 'Working from anywhere: our best remote study tips',
    description:
      'Laptop, charger, a good playlist. How to stay focused when you’re studying away from your desk, from the train to the beach car park.',
    date: '2026-11-06',
    audience: 'students',
    category: 'Study',
    author: RILEY,
    image: p8,
    position: 'center 18%',
  },
  {
    title: 'Cheap eats near Macquarie Park',
    description:
      'Dumplings, bánh mì and the best-value lunch deals within walking distance. Where residents eat well when the budget is tight.',
    date: '2026-11-02',
    audience: 'students',
    category: 'Food',
    author: ALEX,
    image: p1,
  },
  {
    title: 'Budgeting for a semester away',
    description:
      'Rent, groceries, transport and the fun stuff. A simple way to plan a term’s spending together, and what’s already included in an EPIISOD stay.',
    date: '2026-10-29',
    audience: 'parents',
    category: 'Money',
    author: JORDAN,
    image: p7,
  },
  {
    title: 'Sydney’s free things to do this summer',
    description: 'Outdoor cinemas, markets, festivals and beaches. A season of things to do that cost nothing but a train fare.',
    date: '2026-10-25',
    audience: 'students',
    category: 'City life',
    author: SAM,
    image: p9,
  },
  {
    title: 'Cooking for one (without the leftovers)',
    description: 'Five easy dinners for the shared kitchen, with a shopping list that won’t leave half a cabbage wilting in your fridge.',
    date: '2026-10-21',
    audience: 'students',
    category: 'Food',
    author: RILEY,
    image: p6,
  },
  {
    title: 'What a visit looks like for families',
    description:
      'Where to stay nearby, how guest access works and the spots to take your student for a proper meal. Planning a trip to see them.',
    date: '2026-10-17',
    audience: 'parents',
    category: 'City life',
    author: ALEX,
    image: p8,
    position: 'center 18%',
  },
  {
    title: 'Settling in when you feel homesick',
    description:
      'It’s normal, and it passes. Small things that help – from a familiar recipe to a chat with the community team – in the first weeks away.',
    date: '2026-10-13',
    audience: 'students',
    category: 'Wellbeing',
    author: JORDAN,
    image: p4,
  },
  {
    title: 'Keeping your room secure',
    description:
      'How building access, visitors and parcels work, and the simple habits that keep your things safe. Good to know for students and parents alike.',
    date: '2026-10-09',
    audience: 'parents',
    category: 'Safety',
    author: SAM,
    image: p2,
    position: 'center top',
  },
  {
    title: 'Exam season survival kit',
    description:
      'Bookable study rooms, late-night snacks and the best way to plan your revision. Everything you need for the last push of the term.',
    date: '2026-10-05',
    audience: 'students',
    category: 'Study',
    author: RILEY,
    image: p10,
  },
];

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "Dec 1, 2026" (or "Dec 9" without the year) */
export function formatDate(iso: string, withYear = true) {
  const [y, m, d] = iso.split('-').map(Number);
  return `${MONTHS[m - 1]} ${d}${withYear ? `, ${y}` : ''}`;
}

export const AUDIENCE_LABEL: Record<Audience, string> = { parents: 'For parents', students: 'For students' };

/** Every post, featured and listed */
export const ALL_POSTS: Post[] = [...FEATURED, ...POSTS];

/** A post's address: its title, lower case, with hyphens */
export function slugOf(post: Post) {
  return post.title
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export const postHref = (post: Post) => `/v3/home-b/blogs/${slugOf(post)}`;

export const findPost = (slug: string) => ALL_POSTS.find((p) => slugOf(p) === slug);

/** Three to read next: same category first, then the same audience, then the newest */
export function relatedTo(post: Post): Post[] {
  const score = (p: Post) => (p.category === post.category ? 2 : 0) + (p.audience === post.audience ? 1 : 0);
  return ALL_POSTS.filter((p) => p !== post && p.image !== post.image)
    .map((p, i) => ({ p, s: score(p), i }))
    .sort((a, b) => b.s - a.s || a.i - b.i)
    .map(({ p }) => p)
    .filter((p, i, list) => list.findIndex((q) => q.image === p.image) === i)
    .slice(0, 3);
}

/** The post's article: its own, or (until it's written) just its summary */
export function bodyOf(post: Post): ArticleSection[] {
  return post.body ?? ARTICLES[post.title] ?? [{ title: post.title, paragraphs: [post.description] }];
}
