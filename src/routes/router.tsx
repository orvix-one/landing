import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router';
import NotFound from '@/pages/NotFound/NotFound';
// const Login = lazy(() => import('@/pages/Login/Login'));
import Landing from '@/pages/landing/presentation/pages/Landing';
export default function AppRouter() {
  return (
    <Suspense fallback={<h2>Loading...</h2>}>
      <Routes>
        {/* <Route path="/" element={<Navigate replace to="/login" />} /> */}
        <Route path="/" element={<Landing />} />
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
