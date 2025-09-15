import EmptyState from '@/_app/common/components/EmptyState';
import CompanyList from '@/_app/common/modules/company/company-list/company-list';
import { COMPANIES_LIST_QUERY } from '@/_app/common/modules/company/utils/query.companyList';
import { Company, CompanyWithPagination } from '@/_app/gql-types/graphql';
import useQueryState from '@/_app/hooks/use-query-state';

import { useQuery } from '@apollo/client';
import { Pagination, Space } from '@mantine/core';
import { useEffect } from 'react';

const CompaniesPage = () => {
	const [qs, setQs] = useQueryState({
		page: '1',
		limit: '20',
	});

	const variables = {
		input: { limit: parseInt(qs.limit), page: parseInt(qs.page) },
	};

	const {
		data,
		loading: loading__companies,
		refetch,
	} = useQuery<{
		companies: CompanyWithPagination;
	}>(COMPANIES_LIST_QUERY, { variables, fetchPolicy: 'network-only' });

	useEffect(() => {
		refetch(variables);
	}, [qs]);

	return (
		<>
			<CompanyList
				companies={data?.companies?.nodes as Company[]}
				isLoading__companies={loading__companies}
				portal={'admin'}
				onRefetch={() => refetch()}
			/>

			<Space h={20} />

			{!data?.companies?.nodes?.length && !loading__companies ? (
				<EmptyState label={'There is no companies'} />
			) : null}

			{data?.companies?.nodes?.length && !loading__companies ? (
				<Pagination
					value={parseInt(qs.page)}
					onChange={(page) => setQs({ page: page.toString() })}
					total={data?.companies.meta?.totalPages ?? 10}
				/>
			) : null}
		</>
	);
};

export default CompaniesPage;
