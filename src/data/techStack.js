import { GalleryHorizontal } from 'lucide-react'
import { FaJava } from 'react-icons/fa6'
import {
  SiAxios, SiC, SiCss, SiExpress, SiGit, SiGithub, SiGithubactions,
  SiGithubpages, SiGnubash, SiHtml5, SiJavascript, SiLucide, SiMongodb,
  SiNetlify, SiNodedotjs, SiNpm, SiRadixui, SiReact, SiReactrouter,
  SiRedux, SiShadcnui, SiTailwindcss, SiVercel, SiVite,
} from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'

const item = (name, icon, color) => ({ name, icon, color })

export const techStack = [
  { title: 'Frontend', items: [item('HTML5', SiHtml5, '#E34F26'), item('CSS3', SiCss, '#8A63D2'), item('JavaScript', SiJavascript, '#F7DF1E'), item('React', SiReact, '#61DAFB'), item('Tailwind CSS', SiTailwindcss, '#06B6D4')] },
  { title: 'Libraries & UI', items: [item('React Router', SiReactrouter, '#F44250'), item('Axios', SiAxios, '#8B5CF6'), item('Redux Toolkit', SiRedux, '#A78BFA'), item('Lucide React', SiLucide, '#F56565'), item('shadcn/ui', SiShadcnui, '#FFFFFF'), item('Radix UI', SiRadixui, '#FFFFFF'), item('Embla Carousel', GalleryHorizontal, '#34D399')] },
  { title: 'Backend & Database', note: 'Currently learning', items: [item('Node.js', SiNodedotjs, '#5FA04E'), item('Express.js', SiExpress, '#FFFFFF'), item('MongoDB', SiMongodb, '#47A248')] },
  { title: 'Programming Languages', items: [item('C', SiC, '#A8B9CC'), item('Java', FaJava, '#F89820')] },
  { title: 'Tools', items: [item('Git', SiGit, '#F05032'), item('GitHub', SiGithub, '#FFFFFF'), item('Vite', SiVite, '#9B7BFF'), item('npm', SiNpm, '#E5484D'), item('Bash', SiGnubash, '#4EAA25'), item('VS Code', VscVscode, '#2F9BF4'), item('GitHub Actions', SiGithubactions, '#2088FF')] },
  { title: 'Deployment', items: [item('GitHub Pages', SiGithubpages, '#FFFFFF'), item('Vercel', SiVercel, '#FFFFFF'), item('Netlify', SiNetlify, '#00C7B7')] },
]