import ListSkeletons from "@/_app/common/Skeletons/ListSkeletons";
import { Company } from "@/_app/gql-types/graphql";
import { Notify } from "@/_app/utils/Notify";
import { useMutation } from "@apollo/client";
import { Button, Flex, Space, Title } from "@mantine/core";
import { IconPlus } from "@tabler/icons-react";
import { useNavigate } from "react-router-dom";
import { CREATE_COMPANY_MUTATION } from "../utils/query.companyList";
import CompanyCard from "./CompanyCard";

interface Prop {
  portal: "admin" | "recruiter";
  companies: Company[];
  isLoading__companies: boolean;
  onRefetch: () => void;
}

const CommonCompanyList: React.FC<Prop> = ({
  portal,
  companies,
  isLoading__companies,
  onRefetch,
}) => {
  const navigate = useNavigate();

  // const [authUser] = useAtom(userAtom);

  const [createCompany, { loading: creatingCompany }] = useMutation(
    CREATE_COMPANY_MUTATION,
    Notify({
      successTitle: "Company created successfully.",
      successMessage: "Please edit company details",
      onSuccess: (res: any) => {
        onRefetch();
        navigate(
          `/${portal === "recruiter" ? "app" : "admin"}/companies/${
            res?.createCompany?._id
          }`
        );
      },
      errorTitle: "Failed to create new company.",
    })
  );

  return (
    <div>
      <Flex justify={"space-between"} align={"center"}>
        <Title order={2}>All companies</Title>
        <Button
          leftSection={<IconPlus size={16} />}
          loading={creatingCompany}
          onClick={() =>
            createCompany({
              variables: {
                input: {
                  name: `Company ${companies?.length + 1}`,
                  shortDescription: "This is company short description.....",
                  tagLine: "Newly opened",
                },
              },
            })
          }
        >
          Add new
        </Button>
      </Flex>

      <Space h={30} />

      {companies?.map((company: Company, idx: number) => (
        <CompanyCard key={idx} companyData={company} portal={portal} />
      ))}

      <ListSkeletons
        isShow={isLoading__companies}
        skeletonsCount={12}
        height={100}
        isHasData={companies?.length}
      />
    </div>
  );
};

export default CommonCompanyList;
