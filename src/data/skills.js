import {
  Braces,
  Code2,
  ClipboardList,
  Database,
  GitBranch,
  Globe2,
  Layout,
  Palette,
  Search,
} from 'lucide-react';

export const skills = [
  { name: 'HTML5', category: 'Frontend', icon: Globe2 },
  { name: 'CSS3', category: 'Frontend', icon: Palette },
  { name: 'JavaScript', category: 'Frontend', icon: Braces },
  { name: 'React.js', category: 'Frontend', icon: Code2 },
  { name: 'Bootstrap', category: 'Frontend', icon: Layout },
  { name: 'PHP', category: 'Backend', icon: Code2 },
  { name: 'MySQL', category: 'Database', icon: Database },
  { name: 'Python', category: 'Programming', icon: Braces },
  { name: 'Git & GitHub', category: 'Tools', icon: GitBranch },
];

export const services = [
  {
    title: 'Web Development',
    description: 'Build clear web pages and small experiences with HTML, CSS, and JavaScript.',
    icon: Layout,
  },
  {
    title: 'React.js Development',
    description: 'Create reusable, component-based interfaces for personal and student projects.',
    icon: Code2,
  },
  {
    title: 'Responsive Website Design',
    description: 'Adapt layouts, content, and navigation for phones, tablets, and desktops.',
    icon: Globe2,
  },
  {
    title: 'Database Design',
    description: 'Organize tables, relationships, and queries for small application databases.',
    icon: Database,
  },
  {
    title: 'Management System Development',
    description: 'Plan record keeping and CRUD workflows for attendance, inventory, and similar needs.',
    icon: ClipboardList,
  },
  {
    title: 'Basic SEO Optimization',
    description: 'Set page titles, descriptions, and semantic structure for better discoverability.',
    icon: Search,
  },
];
