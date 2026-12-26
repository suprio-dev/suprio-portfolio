import eventsphere from '../assets/images/eventsphere.svg'
import zippyStore from '../assets/images/zippy-store.svg'

// Add your links between the quotes. Empty links show as "coming soon".
export const projects = [
  {
    id: 'eventsphere',
    name: 'EventSphere',
    type: 'Frontend project',
    description:
      'An event discovery and registration interface inspired by platforms like Luma.',
    highlights: [
      'Designed for discovering upcoming events',
      'Event detail views',
      'Event registration experience (frontend only)',
    ],
    stack: ['React', 'Vite', 'JavaScript', 'Tailwind CSS', 'shadcn/ui', 'Lucide React', 'React Router'],
    image: eventsphere,
    repoUrl: '',
    liveUrl: '',
  },
  {
    id: 'zippy-store',
    name: 'Zippy Store',
    type: 'E-commerce web application',
    description:
      'A storefront powered by the DummyJSON API, with a wishlist and cart that persist in the browser.',
    highlights: [
      'Dynamic product listing',
      'Product search',
      'Category filtering',
      'Product details page',
      'Add and remove wishlist items',
      'Add and remove cart items',
      'Saved wishlist and cart (LocalStorage)',
      'Live wishlist and cart counters',
      'Ratings and reviews',
      'Adjustable cart quantities',
      'Toast notifications',
      'Checkout form with customer details',
      'Order confirmation page',
      'Responsive design',
    ],
    stack: ['JavaScript', 'Tailwind CSS', 'DummyJSON API', 'LocalStorage'],
    image: zippyStore,
    repoUrl: '',
    liveUrl: '',
  },
]