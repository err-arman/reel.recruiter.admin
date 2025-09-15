import EmptyState from "@/_app/common/components/EmptyState";
import JobList from "@/_app/common/modules/jobs/jobs-list/JobLists";
import {
  ADMIN_JOBS_LIST_QUERY,
  COMPANIES_SELECT_INPUT_QUERY,
} from "@/_app/common/modules/jobs/utils/query.jobs.";
import {
  Company,
  CompanyWithPagination,
  JobsWithPagination,
  MatchOperator,
} from "@/_app/gql-types/graphql";
import useQueryState from "@/_app/hooks/use-query-state";
import { useQuery } from "@apollo/client";
import { Pagination } from "@mantine/core";
import { useDebouncedState } from "@mantine/hooks";
import { useEffect, useState } from "react";

const JobsPage = () => {
  const [qs, setQs] = useQueryState({
    page: "1",
    limit: "20",
  });

  const [company, setCompany] = useState<string>("");
  const [searchKey, setSearchKey] = useDebouncedState<string>("", 300);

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

  const {
    data,
    loading: loading__jobs,
    refetch,
  } = useQuery<{
    jobs__admin: JobsWithPagination;
  }>(ADMIN_JOBS_LIST_QUERY, { variables });

  useEffect(() => {
    refetch(variables);
  }, [qs]);

  // companies for select input
  const { data: companiesData } = useQuery<{
    companies: CompanyWithPagination;
  }>(COMPANIES_SELECT_INPUT_QUERY);

  return (
    <div>
      <JobList
        jobs={data?.jobs__admin?.nodes || []}
        isLoading__jobs={loading__jobs}
        portal={"admin"}
        onRefetch={() => refetch()}
        onChangeCompany={setCompany}
        onChangeSearchKey={setSearchKey}
        companies={companiesData?.companies?.nodes as Company[]}
      />

      {!data?.jobs__admin?.nodes?.length && !loading__jobs ? (
        <EmptyState label={"There is no jobs posted yet!"} />
      ) : null}

      {data?.jobs__admin?.nodes?.length && !loading__jobs ? (
        <Pagination
          value={parseInt(qs.page)}
          onChange={(page) => setQs({ page: page.toString() })}
          total={data?.jobs__admin?.meta?.totalPages ?? 10}
        />
      ) : null}
    </div>
  );
};

export default JobsPage;
