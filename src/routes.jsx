import { Suspense, lazy } from "react";
import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";
import ErrorPage from "./pages/ErrorPage";
import MasterLayout from "./layouts/MasterLayout";

function lazyWithRetry(importer) {
  return lazy(async () => {
    try {
      return await importer();
    } catch (error) {
      const reloadKey = "sj-chunk-reloaded";
      if (!sessionStorage.getItem(reloadKey)) {
        sessionStorage.setItem(reloadKey, "1");
        window.location.reload();
        return new Promise(() => {});
      }
      sessionStorage.removeItem(reloadKey);
      throw error;
    }
  });
}

const App = lazyWithRetry(() => import("./pages/App"));
const AboutUs = lazyWithRetry(() => import("./pages/AboutUs"));
const PropertyDetails = lazyWithRetry(() => import("./pages/PropertyDetails"));
const SearchPage = lazyWithRetry(() => import("./pages/SearchPage"));
const ContactUs = lazyWithRetry(() => import("./pages/ContactUs"));
const PrecedentialProperty = lazyWithRetry(() => import("./pages/PrecedentialProperty"));
const ProjectsSection = lazyWithRetry(() => import("./pages/ProjectsSection"));
const ProjectDetails = lazyWithRetry(() => import("./pages/ProjectDetails"));
const ReviewsPage = lazyWithRetry(() => import("./pages/ReviewsPage"));

// Auth & Member Pages
const LoginPage = lazyWithRetry(() => import("./pages/LoginPage").then((m) => ({ default: m.LoginPage })));
const SignupPage = lazyWithRetry(() => import("./pages/SignupPage").then((m) => ({ default: m.SignupPage })));
const UserDashboard = lazyWithRetry(() => import("./pages/UserDashBoardPage"));
const ProtectedPage = lazyWithRetry(() => import("./pages/ProtectedPage"));

function RouteFallback() {
  return (
    <div className="flex min-h-[45vh] items-center justify-center bg-[#f7f6f1]">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#dce0d5] border-t-[#354632]" />
    </div>
  );
}

function withSuspense(element) {
  return <Suspense fallback={<RouteFallback />}>{element}</Suspense>;
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <MasterLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        path: "/",
        element: withSuspense(<App />),
      },
      {
        path: "/residential",
        element: withSuspense(<PrecedentialProperty />),
      },
      {
        path: "/commercial",
        element: withSuspense(<PrecedentialProperty />),
      },
      {
        path: "/search",
        element: withSuspense(<SearchPage />),
      },
      {
        path: "/property/:propertyId",
        element: withSuspense(<PropertyDetails />),
      },
      {
        path: "/aboutus",
        element: withSuspense(<AboutUs />),
      },
      {
        path: "/projects",
        element: withSuspense(<ProjectsSection />),
      },
      {
        path: "/project/:projectSlug",
        element: withSuspense(<ProjectDetails />),
      },
      {
        path: "/contactus",
        element: withSuspense(<ContactUs />),
      },
      {
        path: "/reviews",
        element: withSuspense(<ReviewsPage />),
      },
      {
        path: "/login",
        element: withSuspense(<LoginPage />),
      },
      {
        path: "/signup",
        element: withSuspense(<SignupPage />),
      },
      {
        path: "/dashboard",
        element: (
          <Suspense fallback={<RouteFallback />}>
            <ProtectedPage />
          </Suspense>
        ),
        children: [
          {
            index: true,
            element: withSuspense(<UserDashboard />),
          },
        ],
      },
    ],
  },
  {
    path: "*",
    element: <Navigate to="/" replace />,
  },
]);

export default function RouteList() {
  return <RouterProvider router={router} />;
}
