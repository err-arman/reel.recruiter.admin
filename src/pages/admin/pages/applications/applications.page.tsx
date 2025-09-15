import ListSkeletons from "@/_app/common/Skeletons/ListSkeletons";
import EmptyState from "@/_app/common/components/EmptyState";
import ApplicationCard from "@/_app/common/modules/applications/components/ApplicationCard";
import { Admin__Applications__Get__Query } from "@/_app/common/modules/applications/utils/query";
import { ADMIN_JOBS_LIST_DROPDOWN_QUERY } from "@/_app/common/modules/jobs/utils/query.jobs.";
import {
  Application,
  ApplicationWithPagination,
  Job,
  JobsWithPagination,
  MatchOperator,
} from "@/_app/gql-types/graphql";
import useQueryState from "@/_app/hooks/use-query-state";
import { useQuery } from "@apollo/client";
import {
  Flex,
  NumberInput,
  Pagination,
  Select,
  Space,
  Title,
} from "@mantine/core";
import { useState } from "react";

const ApplicationsPage = () => {
  const [job, setJob] = useState<string>("");
  const [yearsOfExperience, setYearsOfExperience] = useState<number | null>(
    null
  );
  const [minSalary, setMinSalary] = useState<number | null>(null);
  const [maxSalary, setMaxSalary] = useState<number | null>(null);

  const [qs, setQs] = useQueryState({
    page: "1",
    limit: "20",
  });

  const buildFilters = () => {
    const filters: any[] = [];

    if (job) {
      filters.push({
        key: "job",
        operator: MatchOperator.Eq,
        value: job,
      });
    }

    if (yearsOfExperience !== null) {
      filters.push({
        key: "applicantAdditionalInfo.yearsOfExperience",
        operator: MatchOperator.Gte,
        value: yearsOfExperience.toString(),
      });
    }

    if (minSalary !== null && minSalary > 0) {
      filters.push({
        key: "expectedSalary",
        operator: MatchOperator.Gte,
        value: minSalary.toString(),
      });
    }

    if (maxSalary !== null) {
      filters.push({
        key: "expectedSalary",
        operator: MatchOperator.Lte,
        value: maxSalary.toString(),
      });
    }

    return filters;
  };

  const variables = {
    input: {
      limit: parseInt(qs.limit),
      page: parseInt(qs.page),
      filters: buildFilters(),
    },
  };

  const { data, loading: isLoading__applications } = useQuery<{
    applications__admin: ApplicationWithPagination;
  }>(Admin__Applications__Get__Query, {
    variables,
    fetchPolicy: "network-only",
  });

  const { data: jobsData, loading: loading__jobs } = useQuery<{
    jobs__admin: JobsWithPagination;
  }>(ADMIN_JOBS_LIST_DROPDOWN_QUERY, {
    variables: {
      input: {
        page: 1,
        limit: 1000,
      },
    },
    // fetchPolicy: 'network-only',
  });

  return (
    <div>
      <Flex justify={"space-between"} align={"center"}>
        <Title order={2}>All applications</Title>
      </Flex>

      <Space h={20} />

      <Flex gap="md" wrap="wrap">
        <Select
          data={[
            {
              label: "All",
              value: "",
            },
            ...getJobsDropdownData(jobsData?.jobs__admin?.nodes || []),
          ]}
          placeholder="Filter by job"
          disabled={loading__jobs}
          onChange={(e) => setJob(e!)}
          style={{ minWidth: 200 }}
        />

        <NumberInput
          placeholder="Min years of experience"
          value={yearsOfExperience ?? ""}
          onChange={(value) => setYearsOfExperience(value === "" ? null : Number(value))}
          min={0}
          max={50}
          style={{ minWidth: 200 }}
        />

        <NumberInput
          placeholder="Min salary"
          value={minSalary ?? ""}
          onChange={(value) => setMinSalary(value === "" ? null : Number(value))}
          min={0}
          style={{ minWidth: 200 }}
        />

        <NumberInput
          placeholder="Max salary"
          value={maxSalary ?? ""}
          onChange={(value) => setMaxSalary(value === "" ? null : Number(value))}
          min={0}
          style={{ minWidth: 200 }}
        />
      </Flex>

      <Space h={30} />

      <div className="grid grid-cols-3 gap-2">
        {data?.applications__admin?.nodes?.map(
          (application: Application, idx: number) => (
            <ApplicationCard
              key={idx}
              application={application}
              portal={"admin"}
            />
          )
        )}
      </div>

      <ListSkeletons
        isShow={isLoading__applications}
        skeletonsCount={12}
        height={100}
        isHasData={data?.applications__admin?.nodes?.length as number}
      />

      <Space h={20} />

      {!data?.applications__admin?.nodes?.length && !isLoading__applications ? (
        <EmptyState label={"There is no applications"} />
      ) : null}

      {data?.applications__admin?.nodes?.length && !isLoading__applications ? (
        <Pagination
          value={parseInt(qs.page)}
          onChange={(page) => setQs({ page: page.toString() })}
          total={data?.applications__admin.meta?.totalPages ?? 10}
        />
      ) : null}
    </div>
  );
};

export default ApplicationsPage;
const getJobsDropdownData = (jobs: any) => {
  const jobsDropdownData: any = [];

  jobs?.map((job: Job) =>
    jobsDropdownData.push({
      label: job?.title,
      value: job?._id,
    })
  );

  return jobsDropdownData;
};
