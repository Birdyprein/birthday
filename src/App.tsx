import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Home from '@/pages/Home';
import Grandma from '@/pages/Grandma';
import Grandpa from '@/pages/Grandpa';

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/grandma" element={<Grandma />} />
        <Route path="/grandpa" element={<Grandpa />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  );
}
