import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./pages/App";
import ErrorPage from "./pages/ErrorPage";
import MasterLayout from "./layouts/MasterLayout";
import AboutUs from "./pages/AboutUs";
import PropertyDetails from "./pages/PropertyDetails";
import SearchPage from "./pages/SearchPage";
import ContactUs from "./pages/ContactUs";
import PrecedentialProperty from "./pages/PrecedentialProperty";
import ProjectsSection from "./pages/ProjectsSection";
import ProjectDetails from "./pages/ProjectDetails";
import ReviewsPage from "./pages/ReviewsPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MasterLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        path: "/",
        element: <App />,
      },
      {
        path: "/residential",
        element: <PrecedentialProperty />,
      },
      {
        path: "/commercial",
        element: <PrecedentialProperty />,
      },
      {
        path: "/search",
        element: <SearchPage />,
      },
      {
        path: "/property/:propertyId",
        element: <PropertyDetails />,
      },
      {
        path: "/aboutus",
        element: <AboutUs />,
      },
      {
        path: "/projects",
        element: <ProjectsSection />,
      },
      {
        path: "/project/:projectSlug",
        element: <ProjectDetails />,
      },
      {
        path: "/contactus",
        element: <ContactUs />,
      },
      {
        path: "/reviews",
        element: <ReviewsPage />,
      },
    ],
  },
]);

export default function RouteList() {
  return <RouterProvider router={router} />;
}
