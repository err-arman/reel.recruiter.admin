import { userAtom } from "@/_app/common/store/user.store";
import {
  Company,
  MatchOperator,
  ServerFileReference,
} from "@/_app/gql-types/graphql";
import { useUploadFile } from "@/_app/hooks/use-upload-file";
import { Notify } from "@/_app/utils/Notify";
import { getFileUrl } from "@/_app/utils/getFileUrl";
import { useMutation } from "@apollo/client";
import { ErrorMessage } from "@hookform/error-message";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  Button,
  Group,
  Input,
  Space,
  Text,
  Textarea,
  rem,
} from "@mantine/core";
import { Dropzone } from "@mantine/dropzone";
import { IconArrowBackUp, IconPhoto, IconPhotoBolt } from "@tabler/icons-react";
import { useAtom } from "jotai";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useParams } from "react-router-dom";
import {
  IBasicInfoFormType,
  Schema__Validation,
} from "../../utils/form.validation";
import { COMPANY_DETAILS_UPDATE_MUTATION } from "../../utils/query.companyList";

interface Prop {
  company?: Company;
  portal: "admin" | "recruiter";
  onRefetch: () => void;
}

const CompanyBasicInfoForm: React.FC<Prop> = ({
  company,
  portal,
  onRefetch,
}) => {
  const router = useParams();
  const [authUser] = useAtom(userAtom);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm<IBasicInfoFormType>({
    resolver: yupResolver(Schema__Validation),
  });

  const [updateCompany, { loading: updating }] = useMutation(
    COMPANY_DETAILS_UPDATE_MUTATION,
    Notify({
      successTitle: "Company Updated successfully",
      errorTitle: "Failed to update company details.",
      onSuccess: () => onRefetch(),
    })
  );

  useEffect(() => {
    setValue("name", company?.name || "");
    setValue("tagLine", company?.tagLine || "");
    setValue("shortDescription", company?.shortDescription || "");
    setValue("longDescription", company?.longDescription || "");
    setValue("logo.path", company?.logo?.path as string);
    setValue("logo.provider", company?.logo?.provider as string);
    setValue("cover.path", company?.cover?.path as string);
    setValue("cover.provider", company?.cover?.provider as string);
  }, [company]);

  const onSubmit = (values: IBasicInfoFormType) => {
    updateCompany({
      variables: {
        where: {
          key: "_id",
          operator: MatchOperator.Eq,
          value: router.companyId,
        },
        input: values,
      },
    });
  };

  // upload file
  const { uploadFile, uploading } = useUploadFile();
  const { uploadFile: uploadCoverFile, uploading: uploadingCover } =
    useUploadFile();

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="gap-10 lg:grid lg:grid-cols-2"
    >
      <div>
        <Input.Wrapper
          label="Company name"
          error={<ErrorMessage errors={errors} name="name" />}
        >
          <Input placeholder="Company name" {...register("name")} />
        </Input.Wrapper>

        <Space h={"sm"} />

        <Input.Wrapper
          label="Tagline"
          error={<ErrorMessage errors={errors} name="tagLine" />}
        >
          <Input placeholder="Tagline" {...register("tagLine")} />
        </Input.Wrapper>

        <Space h={"sm"} />

        <Input.Wrapper
          label="Short description"
          error={<ErrorMessage errors={errors} name="shortDescription" />}
        >
          <Textarea
            placeholder="This is Company Short description"
            rows={3}
            {...register("shortDescription")}
          />
        </Input.Wrapper>

        <Space h={"sm"} />

        <Input.Wrapper
          label="Long description"
          error={<ErrorMessage errors={errors} name="longDescription" />}
        >
          <Textarea
            placeholder="This is Company Long description"
            rows={5}
            {...register("longDescription")}
          />
        </Input.Wrapper>

        <Space h={"sm"} />

        <Button
          type="submit"
          loading={updating}
          disabled={
            !(portal === "admin" || company?.owner?._id === authUser?._id)
          }
        >
          Save
        </Button>
      </div>
      <div>
        {watch("logo.path") ? (
          <div>
            <Text fw={500}>Logo</Text>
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
                  setValue("logo.path", null);
                  setValue("logo.provider", null);
                }}
                size="xs"
              >
                Reset
              </Button>
            </Group>
          </div>
        ) : (
          <Input.Wrapper label="Select logo">
            <Dropzone
              onDrop={async (files) => {
                const result = await uploadFile({
                  file: files[0],
                  folder: "Company__Logo",
                });
                setValue("logo.path", result?.data?.path);
                setValue("logo.provider", result?.data?.provider);
              }}
              loading={uploading}
              maxSize={3 * 1024 ** 2}
              w={200}
              h={200}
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
            </Dropzone>{" "}
          </Input.Wrapper>
        )}

        <Space h={10} />

        {watch("cover.path") ? (
          <div>
            <Text fw={500}>Cover</Text>
            <Space h={5} />
            <img
              src={
                getFileUrl({
                  path: watch("cover.path"),
                  provider: watch("cover.provider") as any,
                } as ServerFileReference)!
              }
              alt="company__cover"
              width={400}
              height={200}
              className="rounded-sm !h-[200px] object-cover"
            />
            <Space h={5} />

            <Group>
              <Button
                leftSection={<IconArrowBackUp />}
                color="red"
                onClick={() => {
                  setValue("cover.path", "");
                  setValue("cover.provider", "");
                }}
                size="xs"
              >
                Reset
              </Button>
            </Group>
          </div>
        ) : (
          <Input.Wrapper label="Select cover">
            <Dropzone
              onDrop={async (files) => {
                const result = await uploadCoverFile({
                  file: files[0],
                  folder: "Company__Cover",
                });
                setValue("cover.path", result?.data?.path);
                setValue("cover.provider", result?.data?.provider);
              }}
              loading={uploadingCover}
              maxSize={3 * 1024 ** 2}
              h={200}
              className="flex items-center justify-center"
            >
              <IconPhotoBolt
                style={{
                  width: rem(52),
                  height: rem(52),
                  color: "var(--mantine-color-blue-6)",
                }}
                stroke={1.5}
              />
            </Dropzone>{" "}
          </Input.Wrapper>
        )}
      </div>
    </form>
  );
};

export default CompanyBasicInfoForm;
