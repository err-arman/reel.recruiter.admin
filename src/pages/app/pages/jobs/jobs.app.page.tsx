import EmptyState from "@/_app/common/components/EmptyState";
import { MY_COMPANIES_SELECT_INPUT_QUERY } from "@/_app/common/modules/company/utils/query.companyList";
import JobList from "@/_app/common/modules/jobs/jobs-list/JobLists";
import { RECRUITER_JOBS_LIST_QUERY } from "@/_app/common/modules/jobs/utils/query.jobs.";
import {
  Company,
  CompanyWithPagination,
  Job,
  JobsWithPagination,
  MatchOperator,
} from "@/_app/gql-types/graphql";
import useQueryState from "@/_app/hooks/use-query-state";
import { useQuery } from "@apollo/client";
import { Pagination } from "@mantine/core";
import { useDebouncedState } from "@mantine/hooks";
import { useEffect, useState } from "react";

const AppJobsPage = () => {
  // page query string
  const [qs, setQs] = useQueryState({
    page: "1",
    limit: "20",
  });

  const [company, setCompany] = useState<string>("");
  const [searchKey, setSearchKey] = useDebouncedState<string>("", 300);

  // api variables
  const variables = {
    input: {
      limit: parseInt(qs.limit),
      page: parseInt(qs.page),
      filters: [
        {
          key: "company",
          operator: MatchOperator.Eq,
          value: company,
        },
        {
          key: "title",
          operator: MatchOperator.Contains,
          value: searchKey,
        },
      ],
    },
  };

  // fetching jobs with recruiter filtering
  const {
    data,
    loading: loading__jobs,
    refetch,
  } = useQuery<{
    jobs__recruiter: JobsWithPagination;
  }>(RECRUITER_JOBS_LIST_QUERY, { variables, fetchPolicy: "network-only" });

  // refetch based on qs
  useEffect(() => {
    refetch(variables);
  }, [qs]);

  // companies for select input
  const { data: myCompanies } = useQuery<{
    myCompanies: CompanyWithPagination;
  }>(MY_COMPANIES_SELECT_INPUT_QUERY);

  return (
    <div>
      <JobList
        jobs={data?.jobs__recruiter?.nodes as Job[]}
        isLoading__jobs={loading__jobs}
        portal={"recruiter"}
        onRefetch={() => refetch()}
        onChangeCompany={setCompany}
        onChangeSearchKey={setSearchKey}
        companies={myCompanies?.myCompanies?.nodes as Company[]}
      />

      {!data?.jobs__recruiter?.nodes?.length && !loading__jobs ? (
        <EmptyState label={"There is no jobs posted yet!"} />
      ) : null}

      {data?.jobs__recruiter?.nodes?.length && !loading__jobs ? (
        <Pagination
          value={parseInt(qs.page)}
          onChange={(page) => setQs({ page: page.toString() })}
          total={data?.jobs__recruiter?.meta?.totalPages ?? 10}
        />
      ) : null}
    </div>
  );
};

export default AppJobsPage;
