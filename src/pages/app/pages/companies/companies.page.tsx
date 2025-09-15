import EmptyState from '@/_app/common/components/EmptyState';
import CompanyList from '@/_app/common/modules/company/company-list/company-list';
import { MY_COMPANIES_LIST_QUERY } from '@/_app/common/modules/company/utils/query.companyList';
import { CompanyWithPagination } from '@/_app/gql-types/graphql';
import useQueryState from '@/_app/hooks/use-query-state';
import { useQuery } from '@apollo/client';
import { Pagination } from '@mantine/core';
import { useEffect } from 'react';

const AppCompaniesPage = () => {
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
		myCompanies: CompanyWithPagination;
	}>(MY_COMPANIES_LIST_QUERY, {
		fetchPolicy: 'network-only',
		variables,
	});

	useEffect(() => {
		refetch(variables);
	}, [qs]);

	return (
		<>
			<CompanyList
				portal={'recruiter'}
				companies={data?.myCompanies?.nodes ?? []}
				isLoading__companies={loading__companies}
				onRefetch={() => refetch()}
			/>

			{!data?.myCompanies?.nodes?.length && !loading__companies ? (
				<EmptyState label={'There is no companies!'} />
			) : null}

			{data?.myCompanies?.nodes?.length && !loading__companies ? (
				<Pagination
					value={parseInt(qs.page)}
					onChange={(page) => setQs({ page: page.toString() })}
					total={data?.myCompanies.meta?.totalPages ?? 10}
				/>
			) : null}
		</>
	);
};

export default AppCompaniesPage;
