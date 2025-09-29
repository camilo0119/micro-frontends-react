import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom';
import MFE1Page from './pages/MFE1Page';
import MFE2Page from './pages/MFE2Page';
import Layout from './components/Layout';

export function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Navigate to="/mfe1" />} />
            <Route path="mfe1" element={<MFE1Page />} />
            <Route path="mfe2" element={<MFE2Page />} />
          </Route>
        </Routes>
    </BrowserRouter>
  );
}
