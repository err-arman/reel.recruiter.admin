import ListSkeletons from "@/_app/common/Skeletons/ListSkeletons";
import { userAtom } from "@/_app/common/store/user.store";
import {
  Company,
  CompanyRecruiter,
  CompanyRecruiterWithPagination,
  MatchOperator,
  ServerFileReference,
} from "@/_app/gql-types/graphql";
import { Notify } from "@/_app/utils/Notify";
import { confirmModal } from "@/_app/utils/confirm";
import { getFileUrl } from "@/_app/utils/getFileUrl";
import { useMutation, useQuery } from "@apollo/client";
import { ErrorMessage } from "@hookform/error-message";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  Avatar,
  Badge,
  Button,
  Drawer,
  Flex,
  Input,
  Menu,
  Paper,
  Space,
  Text,
  Title,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import {
  IconDotsVertical,
  IconMailForward,
  IconPlus,
  IconTrash,
} from "@tabler/icons-react";
import { useAtom } from "jotai";
import React from "react";
import { useForm } from "react-hook-form";
import { useParams } from "react-router-dom";
import * as Yup from "yup";
import {
  COMPANY_RECRUITERS_QUERY,
  INVITE_RECRUITERS_MUTATION,
  REMOVE_RECRUITER,
} from "../../utils/query.companyList";

interface Prop {
  portal: "admin" | "recruiter";
  company?: Company;
}
const ManageRecruiters: React.FC<Prop> = ({ portal, company }) => {
  const router = useParams();
  const [authUser] = useAtom(userAtom);
  const [opened, drawerHandler] = useDisclosure();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(
      Yup.object().shape({
        email: Yup.string().email().required().label("Email"),
      })
    ),
  });

  const variables = {
    input: {
      limit: -1,
      filters: [
        {
          key: "company",
          operator: MatchOperator.Eq,
          value: router?.companyId,
        },
      ],
    },
  };

  // Recruiter Query for recruiter list
  const {
    data: recruiters,
    loading: recruitersLoading,
    refetch,
  } = useQuery<{
    companyRecruiters: CompanyRecruiterWithPagination;
  }>(COMPANY_RECRUITERS_QUERY, { variables });

  // send invitation to recruiters Mutation
  const [sendInvitation, { loading: invite__sending }] = useMutation(
    INVITE_RECRUITERS_MUTATION,
    Notify({
      successTitle: "Invitation successfully sent!",
      onSuccess: () => {
        drawerHandler.close();
        refetch({ variables });
      },
      errorTitle: "Failed to send invitation!",
      errorMessage: "Please try again later",
    })
  );

  const [removeRecruiter] = useMutation(
    REMOVE_RECRUITER,
    Notify({
      successTitle: "Invitation successfully sent!",
      onSuccess: () => {
        drawerHandler.close();
        refetch({ variables });
      },
      errorTitle: "Failed to send invitation!",
      errorMessage: "Please try again later",
    })
  );

  const handleResendMail = (companyRecruiter: CompanyRecruiter) => {
    confirmModal({
      title: "Sure to Resend?",
      onConfirm() {
        sendInvitation({
          variables: {
            input: {
              companyId: router?.companyId,
              email: companyRecruiter?.recruiter?.email,
            },
          },
        });
      },
    });
  };

  const handleRemoveRecruiter = (companyRecruiter: CompanyRecruiter) => {
    confirmModal({
      title: "Sure to Remove?",
      isDangerous: true,
      onConfirm() {
        removeRecruiter({
          variables: {
            input: {
              companyId: router?.companyId,
              recruiterId: companyRecruiter?.recruiter?._id,
            },
          },
        });
      },
    });
  };

  const onSubmit = (values: { email: string }) => {
    sendInvitation({
      variables: {
        input: {
          companyId: router?.companyId,
          email: values?.email,
        },
      },
    });
  };

  return (
    <div>
      <Flex justify={"space-between"} align={"center"}>
        <Title order={4} fw={700}>
          Recruiters
        </Title>
        <Button
          leftSection={<IconPlus size={16} />}
          onClick={drawerHandler.open}
          disabled={
            !(portal === "admin" || company?.owner?._id === authUser?._id)
          }
        >
          Invite
        </Button>
      </Flex>

      <Drawer
        opened={opened}
        onClose={drawerHandler.close}
        title="Invite recruiter"
        position="right"
      >
        <form onSubmit={handleSubmit(onSubmit)}>
          <Input.Wrapper
            label="Recruiter email"
            error={<ErrorMessage errors={errors} name="email" />}
          >
            <Input {...register("email")} placeholder="recruiter@gmail.com" />
          </Input.Wrapper>

          <Space h={10} />

          <Button loading={invite__sending} type="submit" fullWidth>
            Send
          </Button>
        </form>
      </Drawer>
      <Space h={15} />

      {recruiters?.companyRecruiters?.nodes?.map(
        (recruiter: CompanyRecruiter, idx: number) => (
          <Paper
            key={idx}
            px={15}
            py={10}
            className="flex items-center justify-between gap-3"
            withBorder
            my={10}
          >
            <div className="flex items-center gap-2">
              <Avatar
                src={getFileUrl(
                  recruiter?.recruiter?.avatar as ServerFileReference
                )}
                size={"md"}
                radius={100}
              />
              <Text>
                {recruiter?.recruiter?.name ?? recruiter?.recruiter?.email}
              </Text>
              <Badge
                size="sm"
                variant="light"
                color={recruiter?.status === "PENDING" ? "orange" : "teal"}
              >
                {recruiter?.status === "PENDING" ? "Pending" : "Active"}
              </Badge>
            </div>

            {(portal === "admin" || company?.owner?._id === authUser?._id) && (
              <Menu width={200}>
                <Menu.Target>
                  <IconDotsVertical size={16} />
                </Menu.Target>

                <Menu.Dropdown>
                  <Menu.Item
                    leftSection={<IconMailForward />}
                    onClick={() => handleResendMail(recruiter)}
                  >
                    Resend
                  </Menu.Item>
                  <Menu.Item
                    leftSection={<IconTrash />}
                    onClick={() => handleRemoveRecruiter(recruiter)}
                  >
                    Remove
                  </Menu.Item>
                </Menu.Dropdown>
              </Menu>
            )}
          </Paper>
        )
      )}

      <ListSkeletons
        isHasData={recruiters?.companyRecruiters?.nodes?.length as number}
        isShow={recruitersLoading}
        skeletonsCount={12}
        height={80}
      />
    </div>
  );
};

export default ManageRecruiters;
