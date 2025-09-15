import DashboardLayout from "@/_app/common/layouts/DashboardLayout";
import CommonApplicationDetail from "@/_app/common/modules/applications/components/common-application-details";
import { Navigate, RouteObject } from "react-router-dom";
import { adminSidebarMenu } from "./admin.sidebarMenu";
import ApplicationsPage from "./pages/applications/applications.page";
import CompaniesPage from "./pages/companies/companies.page";
import CompanyDetailsPage from "./pages/companies/company.page";
import AdminDashboardPage from "./pages/dashboard/dashboard.page";
import JobCategoriesPage from "./pages/job-categories/job-categories.page";
import CreateNewJobPage from "./pages/jobs/create-new.page";
import JobsPage from "./pages/jobs/jobs.page";
import PromotionalVideosPage from "./pages/promotional-videos/promotionalVideos.page";
import ProfileSettingsPage from "./pages/users/my-profile/profile.page";
import UsersPage from "./pages/users/users.page";

export const adminPortalRouter: RouteObject[] = [
  {
    path: "",
    element: (
      <DashboardLayout
        navlinks={adminSidebarMenu}
        path={"admin"}
        title="Admin Portal"
      />
    ),
    children: [
      {
        path: "",
        element: <Navigate to={"/admin/dashboard"} />,
      },
      {
        path: "dashboard",
        element: <AdminDashboardPage />,
      },
      {
        path: "jobs",
        element: <JobsPage />,
      },

      {
        path: "jobs/create__new",
        element: <CreateNewJobPage />,
      },
      {
        path: "companies",
        element: <CompaniesPage />,
      },
      {
        path: "companies/:companyId",
        element: <CompanyDetailsPage />,
      },
      {
        path: "job-categories",
        element: <JobCategoriesPage />,
      },
      {
        path: "applications",
        element: <ApplicationsPage />,
      },
      {
        path: "applications/:applicationId",
        element: <CommonApplicationDetail />,
      },
      {
        path: "promotional-videos",
        element: <PromotionalVideosPage />,
      },
      {
        path: "users",
        element: <UsersPage />,
      },
      {
        path: "settings/my-profile",
        element: <ProfileSettingsPage />,
      },
    ],
  },
];
