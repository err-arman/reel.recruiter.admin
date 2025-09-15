import { AppNavLink } from '@/_app/models/AppNavLink.model';
import {
	IconComponents,
	IconDashboard,
	IconLayoutGrid,
	IconPaperclip,
	IconTemplate,
	IconUser,
	IconVideo,
	IconViewfinder
} from '@tabler/icons-react';

export const adminSidebarMenu: AppNavLink[] = [
	{
		label: 'Dashboard',
		icon: <IconDashboard />,
		href: 'dashboard',
	},
	{
		label: 'Jobs',
		icon: <IconTemplate />,
		href: 'jobs',
	},
	{
		label: 'Job Categories',
		icon: <IconLayoutGrid />,
		href: 'job-categories',
	},
	{
		label: 'Companies',
		icon: <IconComponents />,
		href: 'companies',
	},
	{
		label: 'Applications',
		icon: <IconPaperclip />,
		href: 'applications',
	},
	{
		label: 'Profile Videos',
		icon: <IconVideo />,
		href: 'profile-videos',
	},
	{
		label: 'Promotional Videos',
		icon: <IconViewfinder />,
		href: 'promotional-videos',
	},
	{
		label: 'Users',
		icon: <IconUser />,
		href: 'users',
	},
];
