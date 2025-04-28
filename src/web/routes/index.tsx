// ```typescript
// import { lazy, Suspense } from 'react';
// import { createBrowserRouter } from 'react-router-dom';
// import { LoadingSpinner } from '@/components/common/LoadingSpinner';

// // Lazy load pages
// const HomePage = lazy(() => import('../pages/HomePage'));
// const GalleryPage = lazy(() => import('../pages/GalleryPage'));
// const PricingPage = lazy(() => import('../pages/PricingPage'));
// const TutorialPage = lazy(() => import('../pages/TutorialPage'));
// const SignInPage = lazy(() => import('../pages/auth/SignInPage'));
// const SignUpPage = lazy(() => import('../pages/auth/SignUpPage'));
// const ProfilePage = lazy(() => import('../pages/ProfilePage'));

// // Wrap components with Suspense
// const withSuspense = (Component: React.ComponentType) => (
//   <Suspense fallback={<LoadingSpinner />}>
//     <Component />
//   </Suspense>
// );

// export const router = createBrowserRouter([
//   {
//     path: '/',
//     element: withSuspense(HomePage),
//   },
//   {
//     path: '/gallery',
//     element: withSuspense(GalleryPage),
//   },
//   {
//     path: '/pricing',
//     element: withSuspense(PricingPage),
//   },
//   {
//     path: '/tutorial',
//     element: withSuspense(TutorialPage),
//   },
//   {
//     path: '/signin',
//     element: withSuspense(SignInPage),
//   },
//   {
//     path: '/signup',
//     element: withSuspense(SignUpPage),
//   },
//   {
//     path: '/settings/profile',
//     element: withSuspense(ProfilePage),
//   },
// ]);
// ```
