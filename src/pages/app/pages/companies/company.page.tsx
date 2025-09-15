import AdditionalInfo from '@/_app/common/modules/company/company-details/AdditionalInfoTab/AdditionalInfo';
import CompanyBasicInfoForm from '@/_app/common/modules/company/company-details/BasicInfoTab/CompanyBasicInfoForm';
import ManagePeople from '@/_app/common/modules/company/company-details/ManagePeopleTab/ManagePeopleMain';
import { COMPANY_DETAILS_QUERY } from '@/_app/common/modules/company/utils/query.companyList';
import { userAtom } from '@/_app/common/store/user.store';
import { Company, MatchOperator } from '@/_app/gql-types/graphql';
import { useQuery } from '@apollo/client';
import { ActionIcon, Badge, Flex, LoadingOverlay, Space, Tabs, Title } from '@mantine/core';
import { IconExternalLink } from '@tabler/icons-react';
import { useAtom } from 'jotai';
import { Link, useParams } from 'react-router-dom';

const AppCompanyDetailsPage = () => {
  const router = useParams();
  const [authUser] = useAtom(userAtom);

  const { data, loading, refetch } = useQuery<{ company: Company }>(
    COMPANY_DETAILS_QUERY,
    {
      variables: {
        where: {
          key: "_id",
          operator: MatchOperator.Eq,
          value: router?.companyId,
        },
      },
      fetchPolicy: "network-only",
    }
  );

	return (
    <div>
      <Flex gap={"lg"} align={"center"}>
        <Title order={3}>{data?.company?.name}</Title>
        {authUser?._id === data?.company?.owner?._id && (
          <Badge variant="dot">Owned</Badge>
        )}

        <ActionIcon
          variant="subtle"
          color="dark"
          component={Link}
          target="_blank"
          to={`https://www.reel-recruits.com/companies/${data?.company?._id}`}
        >
          <IconExternalLink size={22} />
        </ActionIcon>
      </Flex>

      <Space h={30} />

      <Tabs defaultValue="basic__information">
        <Tabs.List>
          <Tabs.Tab value="basic__information">Basic information</Tabs.Tab>
          <Tabs.Tab value="owners__recruiters">Peoples</Tabs.Tab>
          <Tabs.Tab value="additional__info">Additional</Tabs.Tab>
        </Tabs.List>

        <Space h={20} />

        <Tabs.Panel value="basic__information" pos={"relative"}>
          <LoadingOverlay visible={loading} overlayProps={{ blur: 3 }} />
          <CompanyBasicInfoForm
            onRefetch={refetch}
            company={data?.company}
            portal={"recruiter"}
          />
        </Tabs.Panel>
        <Tabs.Panel value="owners__recruiters">
          <ManagePeople portal={"recruiter"} company={data?.company} />
        </Tabs.Panel>

        <Tabs.Panel value="additional__info">
          <AdditionalInfo
            onRefetch={refetch}
            company={data?.company}
            portal="recruiter"
          />
        </Tabs.Panel>
      </Tabs>
    </div>
  );
};

export default AppCompanyDetailsPage;
