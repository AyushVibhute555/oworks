// demo.tsx
import Component, { type ProjectData } from '@/components/ui/stacking-card';

const projects: ProjectData[] = [
  {
    title: 'Matthias Leidinger',
    description:
      'Originally hailing from Austria, Berlin-based photographer Matthias Leindinger is a young creative brimming with talent and ideas.',
    link: '/placeholder.jpg',
    color: '#5196fd',
    textColor: '#ffffff',
  },
  {
    title: 'Clément Chapillon',
    description:
      'This is a story on the border between reality and imaginary, about the contradictory feelings that the insularity of a rocky, arid, and wild territory provokes”—so French photographer Clément.',
    link: '/placeholder.jpg',
    color: '#8f89ff',
    textColor: '#ffffff',
  },
  {
    title: 'Zissou',
    description:
      'Though he views photography as a medium for storytelling, Zissou’s images don’t insist on a narrative. Both crisp and ethereal.',
    link: '/placeholder.jpg',
    color: '#13006c',
    textColor: '#ffffff',
  },
  {
    title: 'Mathias Svold and Ulrik Hasemann',
    description:
      'The coastlines of Denmark are documented in tonal colors in a pensive new series by Danish photographers Ulrik Hasemann and Mathias Svold; an ongoing project investigating how humans interact with and disrupt the Danish coast.',
    link: '/placeholder.jpg',
    color: '#ed649e',
    textColor: '#ffffff',
  },
  {
    title: 'Mark Rammers',
    description:
      'Dutch photographer Mark Rammers has shared with IGNANT the first chapter of his latest photographic project, ‘all over again’—captured while in residency at Hektor, an old farm in Los Valles, Lanzarote.',
    link: '/placeholder.jpg',
    color: '#fd521a',
    textColor: '#ffffff',
  },
];

export function ComponentDemo() {
  return <Component projects={projects} showDemoHero showDemoFooter withLenis />;
}

export { ComponentDemo as DemoOne };
export default ComponentDemo;

