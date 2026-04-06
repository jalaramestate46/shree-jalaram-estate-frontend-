import { Suspense, lazy } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import ErrorPage from "./pages/ErrorPage";
import MasterLayout from "./layouts/MasterLayout";

const App = lazy(() => import("./pages/App"));
const AboutUs = lazy(() => import("./pages/AboutUs"));
const PropertyDetails = lazy(() => import("./pages/PropertyDetails"));
const SearchPage = lazy(() => import("./pages/SearchPage"));
const ContactUs = lazy(() => import("./pages/ContactUs"));
const PrecedentialProperty = lazy(() => import("./pages/PrecedentialProperty"));
const ProjectsSection = lazy(() => import("./pages/ProjectsSection"));
const ProjectDetails = lazy(() => import("./pages/ProjectDetails"));
const ReviewsPage = lazy(() => import("./pages/ReviewsPage"));

function RouteFallback() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-primary" />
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
    ],
  },
]);

export default function RouteList() {
  return <RouterProvider router={router} />;
}
