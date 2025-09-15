import ListSkeletons from '@/_app/common/Skeletons/ListSkeletons';
import EmptyState from '@/_app/common/components/EmptyState';
import UserCard from '@/_app/common/modules/users/components/UserCard';
import UserDetailsUpdateForm from '@/_app/common/modules/users/components/UserDetailsUpdateForm';
import {
	REMOVE_USER_MUTATION,
	USERS__QUERY,
} from '@/_app/common/modules/users/utils/query.users';
import {
	MatchOperator,
	User,
	UserRole,
	UserWithPagination,
} from '@/_app/gql-types/graphql';
import useQueryState from '@/_app/hooks/use-query-state';
import { Notify } from '@/_app/utils/Notify';
import { useMutation, useQuery } from '@apollo/client';
import { Drawer, Flex, Pagination, Select, Space, Title } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { useState } from 'react';

const UsersPage = () => {
	const [qs, setQs] = useQueryState({
		page: '1',
		limit: '20',
	});

	const [opened, drawerHandler] = useDisclosure();
	const [user, setUser] = useState<User | null>(null);
	const [action, setAction] = useState<'Create' | 'Update'>('Create');
	const [role, setRole] = useState<UserRole | string>('');

	const variables = {
		input: {
			limit: parseInt(qs.limit),
			page: parseInt(qs.page),
			filters: [
				{
					key: 'roles',
					operator: MatchOperator.Eq,
					value: role,
				},
			],
		},
	};

	const { data, loading, refetch } = useQuery<{
		users: UserWithPagination;
	}>(USERS__QUERY, { variables, fetchPolicy: 'network-only' });

	// user remove mutation
	const [removeUser] = useMutation(
		REMOVE_USER_MUTATION,
		Notify({
			successTitle: 'User removed successfully',
			onSuccess: () => {
				refetch();
			},
		})
	);

	return (
		<div>
			<Flex justify={'space-between'} align={'center'}>
				<Title order={3}>All users</Title>
				<Select
					label='Role filter'
					data={[
						{
							label: 'Admin',
							value: 'ADMIN',
						},
						{
							label: 'Job Seeker',
							value: 'JOB_SEEKER',
						},
						{
							label: 'Recruiter',
							value: 'RECRUITER',
						},
						{
							label: 'All users',
							value: '',
						},
					]}
					value={role}
					placeholder='Pick a role'
					onChange={(e) => setRole(e!)}
				/>
			</Flex>

			<Space h={30} />

			<Drawer position='right' opened={opened} onClose={drawerHandler?.close}>
				<UserDetailsUpdateForm
					onRefetch={refetch}
					onClose={drawerHandler.close}
					action={action}
					user={user!}
				/>
			</Drawer>

			{data?.users?.nodes?.map((user: User, idx: number) => (
				<UserCard
					key={idx}
					user={user}
					onEdit={() => {
						setUser(user);
						setAction('Update');
						drawerHandler.open();
					}}
					onRemove={() =>
						removeUser({
							variables: {
								where: {
									key: '_id',
									operator: MatchOperator.Eq,
									value: user?._id,
								},
							},
						})
					}
				/>
			))}

			<ListSkeletons
				isHasData={data?.users?.nodes?.length as number}
				isShow={loading}
				height={80}
				skeletonsCount={15}
			/>

			<Space h={20} />

			{!data?.users?.nodes?.length && !loading ? (
				<EmptyState label={'There is no users!'} />
			) : null}

			{data?.users?.nodes?.length && !loading ? (
				<Pagination
					value={parseInt(qs.page)}
					onChange={(page) => setQs({ page: page.toString() })}
					total={data?.users?.meta?.totalPages ?? 10}
				/>
			) : null}
		</div>
	);
};

export default UsersPage;
