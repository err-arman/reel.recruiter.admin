import { userAtom } from "@/_app/common/store/user.store";
import { User, UserRole } from "@/_app/gql-types/graphql";
import { gql, useQuery } from "@apollo/client";
import { LoadingOverlay } from "@mantine/core";
import { useAtom } from "jotai";
import { useNavigate } from "react-router-dom";

const ME_QUERY = gql`
  query MeQuery {
    me {
      _id
      email
      name
      roles
    }
  }
`;

const HomePage = () => {
  const [, setUser] = useAtom(userAtom);
  const navigate = useNavigate();
  useQuery<{ me: User }>(ME_QUERY, {
    onCompleted(data) {
      if (!data.me) {
        localStorage.clear();
        navigate("/auth/login");
        return;
      }

      setUser(data.me);
      if (data.me.roles?.includes(UserRole.Admin)) {
        navigate("/admin");
      } else if (data.me.roles?.includes(UserRole.Recruiter)) {
        navigate("/app");
      } else {
        localStorage.clear();
        window.location.href =
          "/error?error=Forbidden&message=You are not allowed to access this page";
      }
    },
    onError() {
      navigate("/auth/login");
    },
  });

  return <LoadingOverlay opacity={100} visible />;
};

export default HomePage;
