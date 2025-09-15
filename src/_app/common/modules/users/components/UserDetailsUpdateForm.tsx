import DropzoneAvatar from "@/_app/common/components/DropzoneAvatar";
import {
  MatchOperator,
  ServerFileReference,
  User,
} from "@/_app/gql-types/graphql";
import { Notify } from "@/_app/utils/Notify";
import { useMutation } from "@apollo/client";
import { ErrorMessage } from "@hookform/error-message";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  Button,
  Input,
  MultiSelect,
  Paper,
  PasswordInput,
  Space,
  Title,
} from "@mantine/core";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import {
  CHANGE_USER_PASSWORD_FORM_SCHEMA,
  UPDATE_USER_FORM_SCHEMA,
} from "../utils/form.validation";
import {
  CHANGE_USER_PASSWORD_MUTATION,
  UPDATE_USER_MUTATION,
} from "../utils/query.users";

interface IUserDetailsUpdateFormProps {
  onRefetch: () => void;
  onClose: () => void;
  action: "Create" | "Update";
  user: User;
}

const UserDetailsUpdateForm: React.FC<IUserDetailsUpdateFormProps> = ({
  onRefetch,
  onClose,
  user,
}) => {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(UPDATE_USER_FORM_SCHEMA),
  });

  const {
    register: password__form__register,
    handleSubmit: password__form__handleSubmit,

    formState: { errors: password__form__errors },
  } = useForm({
    resolver: yupResolver(CHANGE_USER_PASSWORD_FORM_SCHEMA),
  });

  // update user details mutation
  const [updateUser, { loading: updating }] = useMutation(
    UPDATE_USER_MUTATION,
    Notify({
      successTitle: "User updated successfully.",
      onSuccess: () => {
        onRefetch();
        onClose();
      },
    })
  );

  // change user password by admin mutation
  const [updateUserPassword, { loading: updating__password }] = useMutation(
    CHANGE_USER_PASSWORD_MUTATION,
    Notify({
      successTitle: "User password updated successfully.",
      onSuccess: () => {
        onClose();
      },
    })
  );

  // prefill form
  useEffect(() => {
    setValue("name", user?.name as string);
    setValue("email", user?.email as string);
    setValue("roles", user?.roles ?? []);
    setValue("avatar.path", user?.avatar?.path as string);
    setValue("avatar.provider", user?.avatar?.provider as string);
  }, [user]);

  // submit user info form
  const onSubmitForm = (values: any) => {
    updateUser({
      variables: {
        input: values,
        where: {
          key: "_id",
          operator: MatchOperator.Eq,
          value: user?._id,
        },
      },
    });
    // }
  };

  // handle submit user password
  const handleOnSubmitPasswordForm = (body: { password: string }) => {
    updateUserPassword({
      variables: {
        where: {
          key: "_id",
          operator: MatchOperator.Eq,
          value: user?._id,
        },
        body: {
          password: body.password,
        },
      },
    });

    // }
  };

  return (
    <div>
      <Paper p={10} radius={10} withBorder>
        <Title order={4}>Edit user details</Title>

        <Space h={"md"} />

        <form onSubmit={handleSubmit(onSubmitForm)}>
          {/* {watch("avatar.path") ? (
            <div className="text-center">
              <img
                src={
                  getFileUrl({
                    path: watch("avatar.path"),
                    provider: watch("avatar.provider") as any,
                  } as ServerFileReference)!
                }
                alt="user__avatar"
                width={200}
                height={200}
                className="object-cover rounded-full"
              />
              <Space h={5} />

              <Group justify="center">
                <Button
                  leftSection={<IconArrowBackUp />}
                  color="red"
                  onClick={() => {
                    setValue("avatar.path", "");
                    setValue("avatar.provider", "");
                  }}
                  size="xs"
                >
                  Reset
                </Button>
              </Group>

              <Space h={"md"} />
            </div>
          ) : (
           
          )} */}
          <Input.Wrapper label="Select avatar">
            <DropzoneAvatar
              onChange={(file) => {
                setValue("avatar.path", file?.path);
                setValue("avatar.provider", file?.provider);
              }}
              file={(watch("avatar") as ServerFileReference) || null}
            />
          </Input.Wrapper>

          <Input.Wrapper
            label="Name"
            error={<ErrorMessage errors={errors} name="name" />}
          >
            <Input placeholder="Write name" {...register("name")} />
          </Input.Wrapper>

          <Space h={"sm"} />

          <Input.Wrapper
            label="Email"
            error={<ErrorMessage errors={errors} name="email" />}
          >
            <Input placeholder="Write email" {...register("email")} />
          </Input.Wrapper>

          <Space h={"sm"} />

          <Input.Wrapper
            label="Roles"
            error={<ErrorMessage errors={errors} name="roles" />}
          >
            <MultiSelect
              placeholder="Select user roles"
              data={["JOB_SEEKER", "RECRUITER", "ADMIN"]}
              value={watch("roles") as string[]}
              onChange={(e) => setValue("roles", e!)}
            />
          </Input.Wrapper>

          <Space h={"sm"} />

          <Button type="submit" loading={updating}>
            Save
          </Button>
        </form>
      </Paper>

      <Space h={"lg"} />

      <Paper p={10} radius={10} withBorder>
        <Title order={4}>Change password</Title>

        <Space h={"md"} />

        <form
          onSubmit={password__form__handleSubmit(handleOnSubmitPasswordForm)}
        >
          <Input.Wrapper
            label="New Password"
            error={
              <ErrorMessage errors={password__form__errors} name="password" />
            }
          >
            <PasswordInput
              placeholder="New password"
              {...password__form__register("password")}
            />
          </Input.Wrapper>

          <Space h={"sm"} />

          <Input.Wrapper
            label="Confirm Password"
            error={
              <ErrorMessage
                errors={password__form__errors}
                name="confirmPassword"
              />
            }
          >
            <PasswordInput
              placeholder="Confirm password"
              {...password__form__register("confirmPassword")}
            />
          </Input.Wrapper>

          <Space h={"sm"} />

          <Button type="submit" loading={updating__password} fullWidth>
            Save
          </Button>
        </form>
      </Paper>
    </div>
  );
};

export default UserDetailsUpdateForm;
