import eventsphere from '../assets/images/eventsphere.jpeg'

export const projects = [
  {
    id: 'eventsphere',
    name: 'EventSphere',
    type: 'Frontend for a full-stack event platform',
    description:
      'The frontend of an event platform inspired by Luma and District, designed to help people discover events, host their own, register and manage bookings.',
    highlights: [
      'Explore events and view their details',
      'Event registration and join flows',
      'Host event interface',
      'Booking management screens',
      'Sign-in and payment interfaces',
    ],
    stack: ['React', 'Vite', 'JavaScript', 'Tailwind CSS', 'Redux Toolkit', 'React Router', 'shadcn/ui', 'Lucide React'],
    image: eventsphere,
    repoUrl: 'https://github.com/suprio-dev/EventSphere-Frontend',
liveUrl: 'https://event-sphere-frontend-gamma.vercel.app/',
  },
]