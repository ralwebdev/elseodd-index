import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import HomePage from '../pages/HomePage';
import AboutPage from '../pages/AboutPage';
import ExperimentsPage from '../pages/ExperimentsPage';
import ResearchPage from '../pages/ResearchPage';
import BuildsPage from '../pages/BuildsPage';
import NotFoundPage from '../pages/NotFoundPage';
export default function App() {
  return <BrowserRouter><Routes><Route element={<MainLayout />}><Route index element={<HomePage />} /><Route path="about" element={<AboutPage />} /><Route path="experiments" element={<ExperimentsPage />} /><Route path="research" element={<ResearchPage />} /><Route path="builds" element={<BuildsPage />} /><Route path="*" element={<NotFoundPage />} /></Route></Routes></BrowserRouter>;
}
