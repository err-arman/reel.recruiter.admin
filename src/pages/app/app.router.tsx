import DashboardLayout from "@/_app/common/layouts/DashboardLayout";
import { Navigate, RouteObject } from "react-router-dom";
import { appSidebarMenu } from "./app.sidebarMenu";
import AppApplicationsPage from "./pages/applications/applications.page";
import AppCompaniesPage from "./pages/companies/companies.page";
import AppCompanyDetailsPage from "./pages/companies/company.page";
import AppDashboardPage from "./pages/dashboard/dashboard.page";
import AppCreateNewJobPage from "./pages/jobs/create-new.app.page";
import AppJobsPage from "./pages/jobs/jobs.app.page";
import AppProfileSettingsPage from "./pages/my-profile/profile.app.page";
import CommonApplicationDetail from "@/_app/common/modules/applications/components/common-application-details";

export const appPortalRouter: RouteObject[] = [
  {
    path: "",
    element: (
      <DashboardLayout
        navlinks={appSidebarMenu}
        path={"app"}
        title="Recruiter Portal"
      />
    ),
    children: [
      {
        path: "",
        element: <Navigate to={"/app/dashboard"} />,
      },
      {
        path: "dashboard",
        element: <AppDashboardPage />,
      },
      {
        path: "jobs",
        element: <AppJobsPage />,
      },
      {
        path: "jobs/create__new",
        element: <AppCreateNewJobPage />,
      },
      {
        path: "companies",
        element: <AppCompaniesPage />,
      },
      {
        path: "companies/:companyId",
        element: <AppCompanyDetailsPage />,
      },
      {
        path: "applications",
        element: <AppApplicationsPage />,
      },
      {
        path: "applications/:applicationId",
        element: <CommonApplicationDetail />,
      },
      {
        path: "settings/my-profile",
        element: <AppProfileSettingsPage />,
      },
    ],
  },
];
