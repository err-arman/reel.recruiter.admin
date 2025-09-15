import {
  JobCategory,
  MatchOperator,
  ServerFileReference,
} from "@/_app/gql-types/graphql";
import { useUploadFile } from "@/_app/hooks/use-upload-file";
import { Notify } from "@/_app/utils/Notify";
import { useMutation } from "@apollo/client";
import { ErrorMessage } from "@hookform/error-message";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  Button,
  Checkbox,
  Group,
  Input,
  Space,
  Textarea,
  rem,
} from "@mantine/core";
import { Dropzone } from "@mantine/dropzone";
import { IconArrowBackUp, IconPhoto } from "@tabler/icons-react";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import {
  Category__Form__Validation__Schema,
  ICategoryFormState,
} from "./utils/cat.form.validation";
import {
  CREATE_JOB_CATEGORY_MUTATION,
  UPDATE_JOB_CATEGORY_MUTATION,
} from "./utils/query.job-cat";
import { getFileUrl } from "@/_app/utils/getFileUrl";

const CategoryForm: React.FC<{
  onRefetch: () => void;
  onClose: () => void;
  action: "Create" | "Update";
  cat?: JobCategory;
}> = ({ onRefetch, onClose, action, cat }) => {
  // create | edit job category form
  const {
    register,
    formState: { errors },
    handleSubmit,
    reset,
    setValue,
    watch,
  } = useForm<ICategoryFormState>({
    resolver: yupResolver(Category__Form__Validation__Schema),
  });

  // create job api mutation
  const [createJobCat, { loading: creating__cat }] = useMutation(
    CREATE_JOB_CATEGORY_MUTATION,
    Notify({
      successTitle: "Job category save successfully!",
      errorTitle: "Failed to save job category!",
      errorMessage: "Try again later.",
      onSuccess: () => {
        onClose();
        onRefetch();
        reset({});
      },
    })
  );

  // update job api mutation
  const [updateJobCat, { loading: updating__cat }] = useMutation(
    UPDATE_JOB_CATEGORY_MUTATION,
    Notify({
      successTitle: "Job category save successfully!",
      errorTitle: "Failed to save job category!",
      errorMessage: "Try again later.",
      onSuccess: () => {
        onClose();
        onRefetch();
        reset({});
      },
    })
  );

  // handle submit form
  const onSubmit = (input: ICategoryFormState) => {
    if (action === "Create") {
      createJobCat({
        variables: { input },
      });
    } else {
      updateJobCat({
        variables: {
          input,
          where: {
            key: "_id",
            operator: MatchOperator.Eq,
            value: cat?._id,
          },
        },
      });
    }
  };

  useEffect(() => {
    setValue("name", cat?.name as string);
    setValue("isFeatured", cat?.isFeatured as boolean);
    setValue("logo.path", cat?.logo?.path as string);
    setValue("logo.provider", cat?.logo?.provider as string);
    setValue("shortDescription", cat?.shortDescription as string);
    setValue("longDescription", cat?.longDescription as string);
  }, [cat]);

  const { uploadFile, uploading } = useUploadFile();

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {watch("logo.path") ? (
        <div>
          <Space h={5} />
          <img
            src={
              getFileUrl({
                path: watch("logo.path"),
                provider: watch("logo.provider") as any,
              } as ServerFileReference)!
            }
            alt="job__category__logo"
            width={120}
            height={120}
            className="rounded-full"
          />
          <Space h={5} />

          <Group>
            <Button
              leftSection={<IconArrowBackUp />}
              color="red"
              onClick={() => {
                setValue("logo.path", "");
                setValue("logo.provider", "");
              }}
              size="xs"
            >
              Reset
            </Button>
          </Group>
        </div>
      ) : (
        <Input.Wrapper
          label="Logo"
          error={<ErrorMessage errors={errors} name="logo" />}
        >
          <Dropzone
            onDrop={async (files) => {
              const result = await uploadFile({
                file: files[0],
                folder: "Job__Categories__Logo",
              });
              setValue("logo.path", result?.data?.path);
              setValue("logo.provider", result?.data?.provider);
            }}
            loading={uploading}
            // onReject={(files) => console.log('rejected files', files)}
            maxSize={3 * 1024 ** 2}
            h={200}
            w={200}
            radius={100}
            className="flex items-center justify-center"
          >
            <IconPhoto
              style={{
                width: rem(52),
                height: rem(52),
                color: "var(--mantine-color-blue-6)",
              }}
              stroke={1.5}
            />
          </Dropzone>
        </Input.Wrapper>
      )}

      <Space h={"sm"} />

      <Input.Wrapper
        label="Category name"
        error={<ErrorMessage errors={errors} name="name" />}
      >
        <Input placeholder="Write category name" {...register("name")} />
      </Input.Wrapper>

      <Space h={"sm"} />

      <Input.Wrapper
        label="Short description"
        error={<ErrorMessage errors={errors} name="shortDescription" />}
      >
        <Textarea
          placeholder="Short description"
          {...register("shortDescription")}
        />
      </Input.Wrapper>

      <Space h={"sm"} />

      <Input.Wrapper
        label="Long description"
        error={<ErrorMessage errors={errors} name="longDescription" />}
      >
        <Textarea
          rows={5}
          placeholder="Long description"
          {...register("longDescription")}
        />
      </Input.Wrapper>

      <Space h={"sm"} />

      <Checkbox
        label="Is Featured?"
        checked={watch("isFeatured") || false}
        onChange={(e) => setValue("isFeatured", Boolean(e.target.checked))}
      />

      <Space h={"sm"} />

      <Button loading={creating__cat || updating__cat} type="submit" fullWidth>
        Save
      </Button>
    </form>
  );
};

export default CategoryForm;
