import ListSkeletons from "@/_app/common/Skeletons/ListSkeletons";
import { Company, Job } from "@/_app/gql-types/graphql";
import { getSelectInputData } from "@/_app/utils/getSelectInputData";
import {
  Button,
  Flex,
  Input,
  Select,
  Space,
  Title,
  Tooltip,
} from "@mantine/core";
import { IconPlus } from "@tabler/icons-react";
import { useNavigate } from "react-router-dom";
import JobCard from "./JobCard";

interface Prop {
  portal: "admin" | "recruiter";
  jobs: Job[];
  isLoading__jobs: boolean;
  onRefetch: () => void;
  onChangeCompany: (state: string) => void;
  onChangeSearchKey: (state: string) => void;
  companies: Company[];
}

const JobList: React.FC<Prop> = ({
  jobs,
  isLoading__jobs,
  portal,
  onChangeCompany,
  onChangeSearchKey,
  companies = [],
}) => {
  const navigate = useNavigate();

  return (
    <div>
      <Flex justify={"space-between"} align={"center"}>
        <Title order={2}>All jobs</Title>

        <div className="flex items-center gap-2">
          <Input
            onChange={(e) => onChangeSearchKey(e.target.value as string)}
            placeholder="Search jobs"
          />

          <Select
            data={[
              {
                label: "All",
                value: "",
              },
              ...getSelectInputData(companies),
            ]}
            searchable
            onChange={(e) => onChangeCompany(e as string)}
            placeholder="Select company"
          />
          {!companies?.length ? (
            <Tooltip label={"No company"}>
              <Button
                leftSection={<IconPlus size={16} />}
                disabled={!companies?.length}
                onClick={() =>
                  navigate(
                    portal === "admin"
                      ? "/admin/jobs/create__new"
                      : "/app/jobs/create__new"
                  )
                }
              >
                Add new
              </Button>
            </Tooltip>
          ) : (
            <Button
              leftSection={<IconPlus size={16} />}
              onClick={() =>
                navigate(
                  portal === "admin"
                    ? "/admin/jobs/create__new"
                    : "/app/jobs/create__new"
                )
              }
            >
              Add new
            </Button>
          )}
        </div>
      </Flex>

      <Space h={30} />

      {jobs?.map((job: Job, idx: number) => (
        <JobCard portal={portal} key={idx} jobData={job} />
      ))}

      <ListSkeletons
        isShow={isLoading__jobs}
        skeletonsCount={12}
        height={100}
        isHasData={jobs?.length}
      />
    </div>
  );
};

export default JobList;
