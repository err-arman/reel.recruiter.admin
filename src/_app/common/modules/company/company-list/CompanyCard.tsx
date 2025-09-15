import { userAtom } from '@/_app/common/store/user.store';
import { Company, ServerFileReference } from '@/_app/gql-types/graphql';
import { getFileUrl } from '@/_app/utils/getFileUrl';
import {
	Avatar,
	Badge,
	Flex,
	Group,
	Paper,
	Space,
	Text,
	Title,
} from '@mantine/core';
import { IconLocation, IconUsers } from '@tabler/icons-react';
import { useAtom } from 'jotai';
import React from 'react';
import { useNavigate } from 'react-router-dom';

interface Props {
	portal: 'admin' | 'recruiter';
	companyData: Company;
}
const CompanyCard: React.FC<Props> = ({ portal, companyData }) => {
	const navigate = useNavigate();
	const [authUser] = useAtom(userAtom);

	return (
		<Paper
			px={15}
			py={10}
			radius={5}
			mb={10}
			withBorder
			onClick={() =>
				portal === 'admin'
					? navigate(`/admin/companies/${companyData?._id}`)
					: navigate(`/app/companies/${companyData?._id}`)
			}
			className='cursor-pointer hover:bg-blue-50'
		>
			<Flex gap={10} align={'center'}>
				<Avatar
					src={getFileUrl(companyData.logo as ServerFileReference)}
					size={'xl'}
				/>
				<div>
					<Title order={4}>{companyData?.name}</Title>
					<Text fz={'xs'}>{companyData?.shortDescription}</Text>
					<Space h={10} />
					<Group justify='flex-start' gap={5}>
						{companyData?.location?.address && (
							<Badge
								leftSection={<IconLocation size={16} />}
								color='blue'
								variant='light'
								size='md'
							>
								{companyData?.location?.address}
							</Badge>
						)}

						{companyData?.companySize && (
							<Badge
								leftSection={<IconUsers size={16} />}
								color='grape'
								variant='light'
								size='md'
							>
								{companyData?.companySize}
							</Badge>
						)}

						{authUser?._id === companyData.owner?._id && (
							<Badge variant='dot'>Owned</Badge>
						)}
					</Group>
				</div>
			</Flex>
		</Paper>
	);
};

export default CompanyCard;
