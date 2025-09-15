import { RECRUITER_COMPANY_LIST_FOR_SELECT_INPUT_QUERY } from '@/_app/common/modules/company/utils/query.companyList';
import JobForm from '@/_app/common/modules/jobs/create-job/JobForm';
import { CompanyWithPagination } from '@/_app/gql-types/graphql';
import { useQuery } from '@apollo/client';

// TODO: companies query
// MyComapny
const AppCreateNewJobPage = () => {
	const { data } = useQuery<{
		myCompanies: CompanyWithPagination;
	}>(RECRUITER_COMPANY_LIST_FOR_SELECT_INPUT_QUERY, {
		fetchPolicy: 'network-only',
		variables: {
			input: { limit: -1 },
		},
	});

	return (
		<div>
			<JobForm portal='recruiter' companies={data?.myCompanies?.nodes ?? []} />
		</div>
	);
};

export default AppCreateNewJobPage;
