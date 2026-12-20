export interface LearningItem {
  title: string;
  status: string;
  body: string;
  link: { label: string; href: string };
}

export const learning: LearningItem[] = [
  {
    title: 'Accountable CRM',
    status: 'Course project, in progress',
    body: 'A sales CRM I’m building while taking Ed Donner’s AI Native SDLC course on Udemy. I’m using it to practise spec-driven development, automated checks and agent-based code review. My own additions include a redesigned navigation and a keyboard shortcut for search.',
    link: {
      label: 'Accountable on GitHub',
      href: 'https://github.com/rohit-khanna/udemy-accountable',
    },
  },
  {
    title: 'JavaScript design patterns',
    status: 'Reference notes',
    body: 'Short write-ups with working code for eight patterns, including Observer, Mediator, Command and Facade.',
    link: {
      label: 'Design patterns on GitHub',
      href: 'https://github.com/rohit-khanna/rohit-khanna.github.io/tree/master/JS%20Design%20Patterns',
    },
  },
  {
    title: 'How this site is built',
    status: 'Personal site',
    body: 'A static page in Astro and TypeScript that ships no client-side JavaScript. Even the color picker at the top is plain CSS. I set the brief and built it with AI assistance. Playwright checks the links, mobile layout and accessibility before each deploy.',
    link: {
      label: 'Site source on GitHub',
      href: 'https://github.com/rohit-khanna/rohit-khanna.github.io',
    },
  },
];
