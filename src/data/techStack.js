import { FaJava } from 'react-icons/fa6'
import {
  SiAxios, SiC, SiCss, SiExpress, SiGit, SiGithub, SiGithubactions,
  SiGithubpages, SiGnubash, SiHtml5, SiJavascript, SiLucide, SiMongodb,
  SiNetlify, SiNodedotjs, SiNpm, SiRadixui, SiReact, SiReactrouter,
  SiRedux, SiShadcnui, SiTailwindcss, SiVercel, SiVite,
} from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'

const item = (name, icon) => ({ name, icon })

export const techStack = [
  {
    title: 'Frontend',
    items: [item('HTML5', SiHtml5), item('CSS3', SiCss), item('JavaScript', SiJavascript), item('React', SiReact), item('Tailwind CSS', SiTailwindcss)],
  },
  {
    title: 'Libraries & UI',
    items: [item('React Router', SiReactrouter), item('Axios', SiAxios), item('Redux Toolkit', SiRedux), item('Lucide React', SiLucide), item('shadcn/ui', SiShadcnui), item('Radix UI', SiRadixui)],
  },
  {
    title: 'Backend & Database',
    note: 'Currently learning',
    items: [item('Node.js', SiNodedotjs), item('Express.js', SiExpress), item('MongoDB', SiMongodb)],
  },
  {
    title: 'Programming Languages',
    items: [item('C', SiC), item('Java', FaJava)],
  },
  {
    title: 'Tools',
    items: [item('Git', SiGit), item('GitHub', SiGithub), item('Vite', SiVite), item('npm', SiNpm), item('Bash', SiGnubash), item('VS Code', VscVscode), item('GitHub Actions', SiGithubactions)],
  },
  {
    title: 'Deployment',
    items: [item('GitHub Pages', SiGithubpages), item('Vercel', SiVercel), item('Netlify', SiNetlify)],
  },
]