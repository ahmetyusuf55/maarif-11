import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';

const DashboardPage = lazy(() => import('./app/features/dashboard/DashboardPage'));
const SubjectDetailPage = lazy(() => import('./app/features/subject/SubjectDetailPage'));
const TopicViewerComponent = lazy(() => import('./app/features/topic-viewer/TopicViewerComponent'));
const UnitQuizPage = lazy(() => import('./app/features/assessment/UnitQuizPage'));
const ParollaPage = lazy(() => import('./app/features/assessment/ParollaPage'));

function RouteLoadingFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 text-sm text-slate-600 dark:bg-slate-950 dark:text-slate-400">
      Sayfa yükleniyor...
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<RouteLoadingFallback />}>
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/ders/:subjectId" element={<SubjectDetailPage />} />
          <Route path="/ders/:subjectId/unite/:unitId/test" element={<UnitQuizPage />} />
          <Route path="/ders/:subjectId/unite/:unitId/parolla" element={<ParollaPage />} />
          <Route
            path="/ders/:subjectId/unite/:unitId/konu/:topicId"
            element={<TopicViewerComponent />}
          />
          <Route path="/ders/:subjectId/:unitId/:topicId" element={<TopicViewerComponent />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
