import type { SkillSpotlight, SkillTier } from '../types'

export const skillSpotlights: SkillSpotlight[] = [
  {
    id: 'full-stack',
    title: 'Full-Stack Development',
    description:
      'My primary focus: building complete, responsive web experiences from interface to API.',
    icon: 'stack',
    items: [
      'JavaScript',
      'TypeScript',
      'React',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'REST API',
    ],
  },
  {
    id: 'hardware-iot',
    title: 'Hardware & IoT',
    description:
      'Hands-on prototyping that connects software ideas to sensors and physical devices.',
    icon: 'hardware',
    items: [
      'ESP32',
      'Arduino',
      'C++',
    ],
  },
]

export const skillTiers: SkillTier[] = [
  {
    id: 'advanced',
    level: 'Advanced',
    description: 'Technologies I use regularly to design, build, and ship projects.',
    items: [
      'JavaScript',
      'React',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'Python',
      'CSS',
      'TypeScript',
      'HTML',
      'REST API',
      'Git',
      'GitHub',
      'VS Code',
    ],
  },
  {
    id: 'intermediate',
    level: 'Intermediate',
    description: 'Working knowledge developed through coursework and hands-on projects.',
    items: [
      'MySQL',
      'C++',
      'ESP32',
      'Arduino',
      'Routing & Switching',
      'IP Addressing & Subnetting',
      'DHCP',
      'VLAN',
      'Sensors',
      'Embedded Systems',
      'IoT',
      'Agentic AI',
    ],
  },
  {
    id: 'beginner',
    level: 'Beginner',
    description: 'Currently learning and exploring.',
    items: [
      'MongoDB',
      'Network Troubleshooting',
      'DNS',
      'TCP/IP',
    ],
  },
]
