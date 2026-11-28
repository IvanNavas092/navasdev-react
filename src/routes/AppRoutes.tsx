import { BrowserRouter, Routes, Route } from 'react-router-dom';

import { ProjectDetail } from '../sections/ProjectDetail';
import Home from '../sections/Home';
import NotFound from '../sections/NotFound';
import ScrollToTop from '../utils/scrollToTop';

export default function AppRouter() {
  return (
    <BrowserRouter>
    <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/:id" element={<ProjectDetail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}