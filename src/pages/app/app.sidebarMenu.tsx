import { AppNavLink } from "@/_app/models/AppNavLink.model";
import {
  IconComponents,
  IconDashboard, IconPaperclip, IconTemplate
} from "@tabler/icons-react";

export const appSidebarMenu: AppNavLink[] = [
  {
    label: "App Dashboard",
    icon: <IconDashboard />,
    href: "dashboard",
  },
  {
    label: "Jobs",
    icon: <IconTemplate />,
    href: "jobs",
  },
  {
    label: "Companies",
    icon: <IconComponents />,
    href: "companies",
  },
  {
    label: "Applications",
    icon: <IconPaperclip />,
    href: "applications",
  },
];
