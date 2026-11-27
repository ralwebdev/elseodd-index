import { BrowserRouter, Navigate, Routes, Route } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import HomePage from '../pages/HomePage';
import AboutPage from '../pages/AboutPage';
import WorkPage from '../pages/WorkPage';
import ContactPage from '../pages/ContactPage';
import NotFoundPage from '../pages/NotFoundPage';

export default function App() {
  return <BrowserRouter><Routes><Route element={<MainLayout />}><Route index element={<HomePage />} /><Route path="about" element={<AboutPage />} /><Route path="work" element={<WorkPage />} /><Route path="contact" element={<ContactPage />} /><Route path="experiments" element={<Navigate to="/work" replace />} /><Route path="research" element={<Navigate to="/work" replace />} /><Route path="builds" element={<Navigate to="/work" replace />} /><Route path="*" element={<NotFoundPage />} /></Route></Routes></BrowserRouter>;
}
