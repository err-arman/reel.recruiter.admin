import {
  Application,
  ApplicationStatus,
  ServerFileReference,
} from "@/_app/gql-types/graphql";
import { getFileUrl } from "@/_app/utils/getFileUrl";
import { Notify } from "@/_app/utils/Notify";
import { useMutation } from "@apollo/client";
import { Badge } from "@mantine/core";
import { useEffect, useState } from "react";
import { Invite__Applicant__For__Interview__Mutation } from "../utils/query";

interface IApplicationApplicantCard {
  application: Application;
  onReject: () => void;
  loading?: boolean;
  onRefetch: CallableFunction;
}

export default function ApplicationApplicantCard({
  application,
  onReject = () => console.log("Rejection function not implemented"),
  loading,
  onRefetch,
}: IApplicationApplicantCard) {
  const [currentStatus, setCurrentStatus] = useState(application?.status);

  useEffect(() => {
    setCurrentStatus(application?.status);
  }, [application?.status]);

  const handleReject = () => {
    setCurrentStatus(ApplicationStatus.Rejected);
    onReject();
  };

  const [inviteApplicantMutation, { loading: inviting }] = useMutation(
    Invite__Applicant__For__Interview__Mutation,
    Notify({
      successTitle: "Invite has been sent to applicant.",
      errorTitle: "Failed to invite applicant",
      onSuccess: () => onRefetch(),
    })
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case ApplicationStatus.Approved:
        return "bg-green-100 text-green-800";
      case ApplicationStatus.Rejected:
        return "bg-red-100 text-red-800";
      default:
        return "bg-yellow-100 text-yellow-800";
    }
  };

  return (
    <div className="relative overflow-hidden">
      <div className="flex items-center py-3 space-x-4">
        {/*<img src={image} className="object-cover w-12 h-12 rounded-full" />*/}

        <div className="flex flex-col items-start">
          <h2 className="m-0 text-lg font-semibold">
            {application?.applicant?.name}
          </h2>
          <p className="m-0 text-sm">{application?.applicant?.email}</p>
        </div>
      </div>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-500">Phone</span>
          <span className="text-sm text-gray-900">
            {application?.applicantAdditionalInfo?.phoneNumber}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-500">Position</span>
          <span className="text-sm text-gray-900">
            {application?.job?.jobRoleType}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-500">Company</span>
          <span className="text-sm text-gray-900">
            {application?.company?.name}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-500">
            Years of Experience
          </span>
          <span className="text-sm text-gray-900">
            {application?.applicantAdditionalInfo?.yearsOfExperience || "N/A"}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-500">Work Field</span>
          <span className="text-sm text-gray-900">
            {application?.applicantAdditionalInfo?.workField || "N/A"}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-500">
            Expected Salary
          </span>
          <span className="text-sm text-gray-900">
            {application?.expectedSalary
              ? `${application.expectedSalary.toLocaleString()}`
              : "N/A"}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-500">Status</span>
          <span
            className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(
              application?.status ?? ""
            )}`}
          >
            {currentStatus}
          </span>
        </div>
      </div>
      {application?.isApplicantInvited && (
        <Badge color="yellow" className="absolute right-0 top-1">
          Already Invited
        </Badge>
      )}
      <div className="py-4 space-y-2">
        <a
          href={getFileUrl(application?.cv as ServerFileReference)!}
          target="_blank"
          rel="noreferrer"
          className="block w-full px-4 py-2 text-sm font-medium text-white no-underline bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          Download CV
        </a>
        <button
          onClick={handleReject}
          disabled={currentStatus === ApplicationStatus.Rejected}
          className={`w-full px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white 
            ${
              currentStatus === ApplicationStatus.Rejected
                ? "bg-gray-300 cursor-not-allowed"
                : "bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
            }`}
        >
          {currentStatus === ApplicationStatus.Rejected
            ? loading
              ? "Loading..."
              : "Rejected"
            : "Reject Application"}
        </button>
        <button
          onClick={() =>
            inviteApplicantMutation({
              variables: {
                applicationId: application?._id,
                applicantId: application?.applicant?._id,
                jobId: application?.job?._id,
                companyId: application?.company?._id,
              },
            })
          }
          className={
            "w-full px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500"
          }
          disabled={inviting}
        >
          {inviting ? "Loading..." : "Invite To Video Interview"}
        </button>
      </div>
    </div>
  );
}
