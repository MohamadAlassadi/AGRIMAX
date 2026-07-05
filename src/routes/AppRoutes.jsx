// src/routes/AppRoutes.jsx
import { Routes, Route } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Home from '../pages/Home';
import About from '../pages/About';
import Products from '../pages/Products';
import Contact from '../pages/Contact';

export default function AppRoutes() {
  return (
    <Routes>
      {/* الـ MainLayout يلتف حول كل المسارات كـ Parent Route ليوفر الـ Navbar والـ Footer */}
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="products" element={<Products />} />
        <Route path="contact" element={<Contact />} />
        
        {/* صفحة 404 اختيارية ذكية للتعامل مع المسارات الخاطئة مستقبلاً */}
        <Route path="*" element={
          <div className="py-12 text-center">
            <h2 className="text-2xl font-bold text-red-600">404 - Page Not Found</h2>
          </div>
        } />
      </Route>
    </Routes>
  );
}