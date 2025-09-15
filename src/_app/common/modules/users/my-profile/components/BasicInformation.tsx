import DropzoneAvatar from "@/_app/common/components/DropzoneAvatar";
import { CHANGE_USER_PASSWORD_FORM_SCHEMA } from "@/_app/common/modules/users/utils/form.validation";
import { userAtom } from "@/_app/common/store/user.store";
import { ServerFileReference, User } from "@/_app/gql-types/graphql";
import { Notify } from "@/_app/utils/Notify";
import { useMutation } from "@apollo/client";
import { ErrorMessage } from "@hookform/error-message";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  Button,
  Input,
  Paper,
  PasswordInput,
  Space,
  Title,
} from "@mantine/core";
import { useAtom } from "jotai";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { UPDATE_USER_BASIC_FORM_SCHEMA } from "../utils/basicForm.validation";
import {
  UPDATE_MY_DETAILS_MUTATION,
  UPDATE_MY_PASSWORD_MUTATION,
} from "../utils/query.gql";

interface IUserDetailsUpdateFormProps {
  onRefetch: () => void;
  user: User;
}

const BasicInformation: React.FC<IUserDetailsUpdateFormProps> = ({
  user,
  onRefetch,
}) => {
  const [isChangedState, changeState] = useState<number>(0);
  const [, setUserDetails] = useAtom(userAtom);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(UPDATE_USER_BASIC_FORM_SCHEMA),
  });

  const {
    register: password__form__register,
    handleSubmit: password__form__handleSubmit,

    formState: { errors: password__form__errors },
  } = useForm({
    resolver: yupResolver(CHANGE_USER_PASSWORD_FORM_SCHEMA),
  });

  // update me details mutation
  const [updateMe, { loading: updating }] = useMutation(
    UPDATE_MY_DETAILS_MUTATION,
    Notify({
      successTitle: "Account details updated successfully.",
      onSuccess: () => {
        onRefetch();
        changeState((prev) => prev + 1);
      },
    })
  );

  // change user password by admin mutation
  const [updateMyPassword, { loading: updating__password }] = useMutation(
    UPDATE_MY_PASSWORD_MUTATION,
    Notify({
      successTitle: "My password updated successfully.",
      onSuccess: () => {
        // onClose();
      },
    })
  );

  // prefill form
  useEffect(() => {
    setValue("name", user?.name as string);
    setValue("email", user?.email as string);
    setValue("avatar.path", user?.avatar?.path as string);
    setValue("avatar.provider", user?.avatar?.provider as string);
  }, [user]);

  // user reset
  useEffect(() => {
    if (user) {
      setUserDetails(user);
    }
  }, [isChangedState && user]);

  // submit user info form
  const onSubmitForm = (values: any) => {
    updateMe({
      variables: {
        body: values,
      },
    });
  };

  // handle submit user password
  const handleOnSubmitPasswordForm = (body: { password: string }) => {
    updateMyPassword({
      variables: {
        body: {
          password: body?.password,
        },
      },
    });
  };

  return (
    <div>
      <Paper p={10} radius={10} withBorder>
        <Title order={4}>Edit user details</Title>

        <Space h={"md"} />

        <form onSubmit={handleSubmit(onSubmitForm)}>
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
          <div>
            <Button type="submit" loading={updating}>
              Save
            </Button>
          </div>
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

          <Button type="submit" loading={updating__password}>
            Save
          </Button>
        </form>
      </Paper>
    </div>
  );
};

export default BasicInformation;
