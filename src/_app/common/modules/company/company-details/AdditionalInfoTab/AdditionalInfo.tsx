import { userAtom } from "@/_app/common/store/user.store";
import { Company, MatchOperator } from "@/_app/gql-types/graphql";
import { Notify } from "@/_app/utils/Notify";
import { useMutation } from "@apollo/client";
import { ErrorMessage } from "@hookform/error-message";
import { yupResolver } from "@hookform/resolvers/yup";
import { Button, Input, Select, Space, Title } from "@mantine/core";
import { useAtom } from "jotai";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useParams } from "react-router-dom";
import {
  Additional__Info__Schema__Validation,
  IAdditionalInfoFormType,
} from "../../utils/form.validation";
import { COMPANY_DETAILS_UPDATE_MUTATION } from "../../utils/query.companyList";

const AdditionalInfo: React.FC<{
  company?: Company;
  portal: "admin" | "recruiter";
  onRefetch: () => void;
}> = ({ company, portal, onRefetch }) => {
  const router = useParams();
  const [authUser] = useAtom(userAtom);

  const {
    register,
    watch,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<IAdditionalInfoFormType>({
    resolver: yupResolver(Additional__Info__Schema__Validation),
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
    setValue("website", company?.website as string);
    setValue("companySize", company?.companySize as string);
    setValue("location", company?.location?.address as string);
    setValue("socialLinks.facebook", company?.socialLinks?.facebook as string);
    setValue("socialLinks.github", company?.socialLinks?.github as string);
    setValue("socialLinks.linkedin", company?.socialLinks?.linkedin as string);
    setValue("socialLinks.twitter", company?.socialLinks?.twitter as string);
    setValue("socialLinks.youtube", company?.socialLinks?.youtube as string);
  }, [company]);

  const onSubmit = (values: IAdditionalInfoFormType) => {
    updateCompany({
      variables: {
        where: {
          key: "_id",
          operator: MatchOperator.Eq,
          value: router.companyId,
        },
        input: { ...values, location: { address: values.location } },
      },
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-2 gap-7">
      <div>
        <Title order={3}>About Company</Title>

        <Space h={20} />

        <Input.Wrapper
          label="Website"
          error={<ErrorMessage errors={errors} name="website" />}
        >
          <Input {...register("website")} placeholder="Write website url" />
        </Input.Wrapper>

        <Space h={"sm"} />

        {/* <Input.Wrapper label='Location'>
					<Input placeholder='Write location' />
				</Input.Wrapper>

				<Space h={'sm'} /> */}

        <Input.Wrapper
          label="Company size"
          error={<ErrorMessage errors={errors} name="companySize" />}
        >
          <Select
            data={[
              "1-9",
              "10-29",
              "30-49",
              "50-99",
              "100-199",
              "200-499",
              "500+",
            ]}
            {...register("companySize")}
            placeholder="Write employee range (10 - 29)"
            onChange={(e) => setValue("companySize", e!)}
            value={watch("companySize")}
          />
        </Input.Wrapper>

        <Space h={"sm"} />

        <Input.Wrapper
          label="Location"
          error={<ErrorMessage errors={errors} name="location" />}
        >
          <Input
            {...register("location")}
            placeholder="Write company location"
          />
        </Input.Wrapper>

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
        <Title order={3}>Social Links</Title>

        <Space h={20} />

        <Input.Wrapper
          label="Facebook"
          error={<ErrorMessage errors={errors} name="socialLinks.facebook" />}
        >
          <Input
            {...register("socialLinks.facebook")}
            placeholder="https://facebook.com/mehedi"
          />
        </Input.Wrapper>

        <Space h={"sm"} />

        <Input.Wrapper
          label="Twitter"
          error={<ErrorMessage errors={errors} name="socialLinks.github" />}
        >
          <Input
            {...register("socialLinks.twitter")}
            placeholder="https://twitter.com/mehedi"
          />
        </Input.Wrapper>

        <Space h={"sm"} />

        <Input.Wrapper
          label="Github"
          error={<ErrorMessage errors={errors} name="socialLinks.github" />}
        >
          <Input
            {...register("socialLinks.github")}
            placeholder="https://github.com/mehedi"
          />
        </Input.Wrapper>

        <Space h={"sm"} />

        <Input.Wrapper
          label="Linkedin"
          error={<ErrorMessage errors={errors} name="socialLinks.linkedin" />}
        >
          <Input
            {...register("socialLinks.linkedin")}
            placeholder="https://linkedin.com/in/@mehedi"
          />
        </Input.Wrapper>

        <Space h={"sm"} />

        <Input.Wrapper
          label="Youtube"
          error={<ErrorMessage errors={errors} name="socialLinks.youtube" />}
        >
          <Input
            {...register("socialLinks.youtube")}
            placeholder="https://youtube.com/@mehedi"
          />
        </Input.Wrapper>
      </div>
    </form>
  );
};

export default AdditionalInfo;
