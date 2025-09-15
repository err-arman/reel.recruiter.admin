import JobForm from "@/_app/common/modules/jobs/create-job/JobForm";
import { COMPANIES_SELECT_INPUT_QUERY } from "@/_app/common/modules/jobs/utils/query.jobs.";
import { CompanyWithPagination } from "@/_app/gql-types/graphql";
import { useQuery } from "@apollo/client";

// TODO: companies query
const CreateNewJobPage = () => {
  // fetching companies for select
  const { data } = useQuery<{
    companies: CompanyWithPagination;
  }>(COMPANIES_SELECT_INPUT_QUERY, {
    variables: {
      limit: -1,
    },
  });

  return (
    <div>
      <JobForm portal="admin" companies={data?.companies?.nodes ?? []} />
    </div>
  );
};

export default CreateNewJobPage;
