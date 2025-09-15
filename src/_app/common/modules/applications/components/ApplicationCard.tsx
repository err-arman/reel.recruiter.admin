import { Application } from '@/_app/gql-types/graphql';
import React from 'react';

import {
	Avatar,
	Badge,
	Button,
	Paper,
	Space,
	Text,
	Title,
} from '@mantine/core';
import { format } from 'date-fns';
import { useNavigate } from 'react-router-dom';

const ApplicationCard: React.FC<{
	application: Application;
	portal: 'admin' | 'recruiter';
}> = ({ application, portal }) => {
	const navigate = useNavigate();

	return (
		<Paper
			px={15}
			py={10}
			radius={5}
			mb={10}
			withBorder
			className='gap-4 cursor-pointer hover:bg-blue-50 lg:flex relative'
		>
			{application?.isApplicantInvited && (
				<Badge color='yellow' className='absolute top-2 right-2'>
					Already Invited
				</Badge>
			)}
			<Avatar size={'lg'} color='teal'>
				N
			</Avatar>

			<div>
				<Title order={4}>{application?.job?.title}</Title>
				<Text fz={'sm'} fw={500}>
					{application?.company?.name}
				</Text>

				<Space h={3} />

				<Text size='md' fw={700} color='gray'>
					Applied by
				</Text>

				<Space h={3} />

				<Text fz={'sm'} fw={500}>
					{application?.applicant?.name}
				</Text>
				<Text fz={'sm'} fw={500}>
					{application?.applicant?.email}
				</Text>

				<Space h={3} />

				<Text size='md' fw={700} color='gray'>
					Applied on
				</Text>

				<Text fz={'sm'} fw={500}>
					{format(application?.createdAt, 'dd MMMM yyyy')}
				</Text>

				<Space h={'xs'} />

				<Button
					onClick={() =>
						portal === 'admin'
							? navigate(`/admin/applications/${application?._id}`)
							: navigate(`/app/applications/${application?._id}`)
					}
				>
					View Application
				</Button>
			</div>
		</Paper>
	);
};

export default ApplicationCard;
