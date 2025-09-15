import ListSkeletons from '@/_app/common/Skeletons/ListSkeletons';
import EmptyState from '@/_app/common/components/EmptyState';
import CategoryForm from '@/_app/common/modules/job-categories/CategoryForm';
import JobCategoryCard from '@/_app/common/modules/job-categories/JobCategoryCard';
import {
	JOB_CATEGORIES_QUERY,
	REMOVE_JOB_CATEGORY_MUTATION,
} from '@/_app/common/modules/job-categories/utils/query.job-cat';
import {
	JobCategory,
	JobCategoryWithPagination,
	MatchOperator,
} from '@/_app/gql-types/graphql';
import useQueryState from '@/_app/hooks/use-query-state';
import { Notify } from '@/_app/utils/Notify';
import { useMutation, useQuery } from '@apollo/client';
import { Button, Drawer, Flex, Pagination, Space, Title } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconPlus } from '@tabler/icons-react';
import { useState } from 'react';

const JobCategoriesPage = () => {
	const [qs, setQs] = useQueryState({
		page: '1',
		limit: '20',
	});

	const [opened, drawerHandler] = useDisclosure();
	const [cat, setCat] = useState<JobCategory | null>(null);
	const [action, setAction] = useState<'Create' | 'Update'>('Create');

	const variables = {
		input: { limit: parseInt(qs.limit), page: parseInt(qs.page) },
	};

	// fetching job categories
	const { data, loading, refetch } = useQuery<{
		jobCategories: JobCategoryWithPagination;
	}>(JOB_CATEGORIES_QUERY, { variables, fetchPolicy: 'network-only' });

	const [removeJobCat] = useMutation(
		REMOVE_JOB_CATEGORY_MUTATION,
		Notify({
			successTitle: 'Job category has been removed!',
			onSuccess: () => refetch(),
			errorTitle: 'Failed to remove job category',
			errorMessage: 'Please try again later.',
		})
	);
	return (
		<div>
			<Flex justify={'space-between'} align={'center'}>
				<Title order={3}>Job categories</Title>
				<Button
					onClick={() => {
						setCat(null);
						setAction('Create');
						drawerHandler.open();
					}}
					leftSection={<IconPlus />}
				>
					Add new
				</Button>
			</Flex>

			<Space h={30} />

			<Drawer position='right' opened={opened} onClose={drawerHandler?.close}>
				<CategoryForm
					onRefetch={refetch}
					onClose={drawerHandler.close}
					action={action}
					cat={cat!}
				/>
			</Drawer>

			<div className='grid grid-cols-3 gap-4'>
				{data?.jobCategories?.nodes?.map((cat: JobCategory, idx: number) => (
					<JobCategoryCard
						key={idx}
						jobCat={cat}
						onEdit={() => {
							setCat(cat);
							drawerHandler.open();
							setAction('Update');
						}}
						onRemove={() =>
							removeJobCat({
								variables: {
									where: {
										key: '_id',
										operator: MatchOperator.Eq,
										value: cat?._id,
									},
								},
							})
						}
					/>
				))}
			</div>

			<ListSkeletons
				isHasData={data?.jobCategories?.nodes?.length as number}
				isShow={loading}
				height={80}
				skeletonsCount={15}
			/>

			<Space h={20} />

			{!data?.jobCategories?.nodes?.length && !loading ? (
				<EmptyState label={'There is no job categories!'} />
			) : null}

			{data?.jobCategories?.nodes?.length && !loading ? (
				<Pagination
					value={parseInt(qs.page)}
					onChange={(page) => setQs({ page: page.toString() })}
					total={data?.jobCategories?.meta?.totalPages ?? 10}
				/>
			) : null}
		</div>
	);
};

export default JobCategoriesPage;
