import { Job, Job_Publish_Status } from '@/_app/gql-types/graphql';
import { Badge, Group, Paper, Space, Text, Title } from '@mantine/core';
import {
	IconMoneybag,
	IconUserHexagon,
	IconWorldCheck,
} from '@tabler/icons-react';
import React from 'react';
import { useNavigate } from 'react-router-dom';

interface Props {
	portal: 'admin' | 'recruiter';
	jobData: Job;
}
const JobCard: React.FC<Props> = ({ portal, jobData }) => {
	const navigate = useNavigate();
	// const [authUser] = useAtom(userAtom);

	return (
		<Paper
			px={15}
			py={10}
			radius={5}
			mb={10}
			withBorder
			onClick={() =>
				portal === 'admin'
					? navigate(`/admin/jobs/create__new?jobId=${jobData?._id}`)
					: navigate(`/app/jobs/create__new?jobId=${jobData?._id}`)
			}
			className='cursor-pointer hover:bg-blue-50'
		>
			<Group justify='flex-start' gap={5}>
				{jobData?.jobLocationType && (
					<Badge
						leftSection={<IconUserHexagon size={16} />}
						color='teal'
						size='lg'
						variant='light'
					>
						{jobData?.jobLocationType}
					</Badge>
				)}

				{jobData?.jobRoleType && (
					<Badge
						leftSection={<IconWorldCheck size={16} />}
						color='blue'
						size='lg'
						variant='light'
					>
						{jobData?.jobRoleType}
					</Badge>
				)}

				{jobData?.salaryRangeMax && (
					<Badge
						leftSection={<IconMoneybag size={16} />}
						color='grape'
						size='lg'
						variant='light'
					>
						{jobData?.salaryRangeMax} - {jobData?.salaryRangeMin}
					</Badge>
				)}
			</Group>
			<Space h={10} />
			<Title order={4}>{jobData?.title}</Title>
			<Text fz={'xs'}>{jobData?.shortDescription}</Text>

			<div className='flex items-center gap-1 mt-2'>
				<Badge size='sm' color={jobData.isApproved ? 'green' : 'red'}>
					{jobData.isApproved ? 'Approved' : 'Not Approved'}
				</Badge>
				<Badge
					size='sm'
					color={
						jobData.publishStatus === Job_Publish_Status.Published
							? 'green'
							: 'red'
					}
				>
					{jobData.publishStatus === Job_Publish_Status.Published
						? 'Published'
						: 'Drafted'}
				</Badge>
			</div>
		</Paper>
	);
};

export default JobCard;
