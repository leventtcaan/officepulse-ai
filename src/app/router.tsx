import { createBrowserRouter } from "react-router-dom";
import AppLayout from "../components/layout/AppLayout";
import PublicLayout from "../components/layout/PublicLayout";
import ActionCenterPage from "../pages/ActionCenterPage";
import EmployeeCheckInPage from "../pages/EmployeeCheckInPage";
import HROverviewPage from "../pages/HROverviewPage";
import InternCheckInPage from "../pages/InternCheckInPage";
import LandingPage from "../pages/LandingPage";
import ManagerDashboardPage from "../pages/ManagerDashboardPage";
import PrivacyPrinciplesPage from "../pages/PrivacyPrinciplesPage";

export const router = createBrowserRouter([
  {
    element: <PublicLayout />,
    children: [
      {
        path: "/",
        element: <LandingPage />,
      },
      {
        path: "/privacy",
        element: <PrivacyPrinciplesPage />,
      },
    ],
  },
  {
    element: <AppLayout />,
    children: [
      {
        path: "/check-in",
        element: <EmployeeCheckInPage />,
      },
      {
        path: "/intern-check-in",
        element: <InternCheckInPage />,
      },
      {
        path: "/manager",
        element: <ManagerDashboardPage />,
      },
      {
        path: "/hr",
        element: <HROverviewPage />,
      },
      {
        path: "/actions",
        element: <ActionCenterPage />,
      },
    ],
  },
]);
