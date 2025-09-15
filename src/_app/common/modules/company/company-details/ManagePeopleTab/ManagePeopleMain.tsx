import { Space } from "@mantine/core";
import ManageOwner from "./ManageOwner";
import ManageRecruiters from "./ManageRecruiters";
import React from "react";
import { Company } from "@/_app/gql-types/graphql";

interface Prop {
  portal: "admin" | "recruiter";
  company?: Company;
}

const ManagePeople: React.FC<Prop> = ({ portal, company }) => {
  return (
    <div>
      <ManageOwner portal={portal} company={company} />
      <Space h={30} />
      <ManageRecruiters portal={portal} company={company} />
    </div>
  );
};

export default ManagePeople;
