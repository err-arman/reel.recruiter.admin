import {
	Company,
	MatchOperator,
	ServerFileReference,
	User,
	UserWithPagination,
} from '@/_app/gql-types/graphql';
import { Notify } from '@/_app/utils/Notify';
import { getFileUrl } from '@/_app/utils/getFileUrl';
import { useMutation, useQuery } from '@apollo/client';
import {
	Avatar,
	Button,
	Flex,
	Menu,
	Paper,
	Space,
	Text,
	Title,
} from '@mantine/core';
import React from 'react';
import { useParams } from 'react-router-dom';
import {
	CHANGE_OWNERS_USERS_QUERY,
	COMPANY_OWNER_QUERY,
	UPDATE_COMPANY_OWNER_MUTATION,
} from '../../utils/query.companyList';

interface Prop {
	portal: 'admin' | 'recruiter';
	company?: Company;
}

const ManageOwner: React.FC<Prop> = ({ portal }) => {
	const router = useParams();

	const { data, refetch: refetchOwners } = useQuery<{ company: Company }>(
		COMPANY_OWNER_QUERY,
		{
			variables: {
				where: {
					key: '_id',
					operator: MatchOperator.Eq,
					value: router?.companyId,
				},
			},
		}
	);

	// update owner Mutation
	const [updateCompanyOwner, { loading: updating }] = useMutation(
		UPDATE_COMPANY_OWNER_MUTATION,
		Notify({
			successTitle: 'Owner successfully change!',
			onSuccess: () => refetchOwners(),
			errorTitle: 'Failed to update owner!',
			errorMessage: 'Please try again later',
		})
	);

	// Users Query for owners
	const { data: users } = useQuery<{
		users: UserWithPagination;
	}>(CHANGE_OWNERS_USERS_QUERY, {
		variables: {
			input: {
				limit: -1,
				filters: [
					{
						and: [
							{
								key: 'roles',
								operator: MatchOperator.Contains,
								value: 'RECRUITER',
							},
							{
								key: 'isPending',
								operator: MatchOperator.Eq,
								value: 'false',
							},
						],
					},
				],
			},
		},
	});
	return (
		<div>
			<Title order={4} fw={700}>
				Owner
			</Title>

			<Space h={15} />

			<Paper
				px={15}
				py={10}
				radius={10}
				className='flex items-center justify-between gap-3'
				withBorder
			>
				<Flex gap={10} align={'center'}>
					<Avatar
						src={getFileUrl(
							data?.company?.owner?.avatar as ServerFileReference
						)}
						size={'md'}
						radius={100}
					/>
					<Text fw={500}>{data?.company?.owner?.name ?? 'No name'}</Text>
				</Flex>

				<Menu>
					<Menu.Target>
						<Button
							variant='light'
							loading={updating}
							disabled={portal === 'recruiter'}
						>
							Change owner
						</Button>
					</Menu.Target>

					<Menu.Dropdown w={200}>
						{users?.users?.nodes?.map((item: User, idx: number) => (
							<Menu.Item
								key={idx}
								my={5}
								onClick={() =>
									updateCompanyOwner({
										variables: {
											where: {
												key: '_id',
												operator: MatchOperator.Eq,
												value: router?.companyId,
											},
											input: {
												ownerId: item?._id,
											},
										},
									})
								}
							>
								<Flex gap={10} align={'center'}>
									<Avatar
										src={
											'https://www.pngkey.com/png/full/72-729716_user-avatar-png-graphic-free-download-icon.png'
										}
										size={'md'}
										radius={100}
									/>
									<Text>{item?.name}</Text>
								</Flex>
							</Menu.Item>
						))}
					</Menu.Dropdown>
				</Menu>
			</Paper>
		</div>
	);
};

export default ManageOwner;
