import type { Project } from './types';

export const projects: Project[] = [
  {
    id: 'proj-1',
    imgPlaceholder: 'screenshot: data storytelling toolkit',
    title: 'Open-source data storytelling toolkit',
    desc: 'A small library for turning messy datasets into clear, presentable charts.',
    tags: ['TypeScript', 'D3', 'open source'],
  },
  {
    id: 'proj-2',
    imgPlaceholder: 'screenshot: team health dashboard',
    title: 'Engineering team health dashboard',
    desc: 'Internal tool tracking delivery health and technical debt across squads.',
    tags: ['React', 'Node', 'internal tool'],
  },
  {
    id: 'proj-3',
    imgPlaceholder: 'screenshot: physics simulation playground',
    title: 'Physics simulation playground',
    desc: 'Interactive simulations exploring classic physics problems in the browser.',
    tags: ['Canvas', 'physics', 'side project'],
  },
  {
    id: 'proj-4',
    imgPlaceholder: 'photo: hackathon prototype',
    title: 'IoT hackathon prototype',
    desc: 'A weekend prototype built at a hackathon, connecting sensors to a live dashboard.',
    tags: ['IoT', 'hackathon'],
  },
];
