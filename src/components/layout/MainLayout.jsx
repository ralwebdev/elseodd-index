import { Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';

const metadata = {
  '/': ['elseodd.com | Independent experimental lab', 'Exploring random ideas, running small-scale experiments, and building practical solutions.'],
  '/about': ['About | elseodd.com', 'Learn about the curiosity-driven research and experiment lab.'],
  '/experiments': ['Experiments | elseodd.com', 'Hands-on tests, quick trials, and odd ideas from the workbench.'],
  '/research': ['Research | elseodd.com', 'Research notes and open questions from exploring unusual problems.'],
  '/builds': ['Builds | elseodd.com', 'Small tools, workflows, and practical prototypes from the lab.'],
};

export default function MainLayout() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    const [title, description] = metadata[pathname] || ['Page not found | elseodd.com', 'The requested page could not be found.'];
    document.title = title;
    document.querySelector('meta[name="description"]').setAttribute('content', description);
  }, [pathname]);
  return <div className="min-h-screen flex flex-col bg-white text-[#252B39] selection:bg-[#EDF5FF] selection:text-[#2684FF]"><Header /><main className="flex-1"><Outlet /></main><Footer /></div>;
}
