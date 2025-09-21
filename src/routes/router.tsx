import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router';
import Blog from '@/pages/landing/presentation/pages/Blog/index';
// const Login = lazy(() => import('@/pages/Login/Login'));
import LandingHome from '@/pages/landing/presentation/pages/Home';
import Projects from '@/pages/landing/presentation/pages/Projects';
import Services from '@/pages/landing/presentation/pages/Services';
import NotFound from '@/pages/NotFound/NotFound';
export default function AppRouter() {
  return (
    <Suspense fallback={<h2>Loading...</h2>}>
      <Routes>
        {/* <Route path="/" element={<Navigate replace to="/login" />} /> */}
        <Route path="/" element={<LandingHome />} />
        <Route path="/services" element={<Services />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/blog" element={<Blog />} />
        {/* <Route
          path="/"
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<Dashboard />} />
        </Route> */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}
