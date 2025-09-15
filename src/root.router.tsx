import { Outlet, createBrowserRouter, useNavigate } from "react-router-dom";

import { gql, useQuery } from "@apollo/client";
import { LoadingOverlay } from "@mantine/core";
import { useAtom } from "jotai";
import { userAtom } from "./_app/common/store/user.store";
import { User, UserRole } from "./_app/gql-types/graphql";
import NotFoundPage from "./pages/_404.page";
import { adminPortalRouter } from "./pages/admin/admin.router";
import { appPortalRouter } from "./pages/app/app.router";
import ForgetPasswordPage from "./pages/auth/forget_password/forget_password.page";
import LoginPage from "./pages/auth/login/login.page";
import ResetPasswordPage from "./pages/auth/reset_password/reset_password.page";
import HomePage from "./pages/home.page";
import DirectLogin from "./pages/direct-login.page";
import ErrorPage from "./pages/error.page";

const ME_QUERY = gql`
  query Me {
    me {
      _id
      email
      name
      roles
      avatar {
        path
        provider
      }
    }
  }
`;

const AdminRouteProtection = () => {
  const [user, setUser] = useAtom(userAtom);
  const navigate = useNavigate();
  const { loading } = useQuery<{ me: User }>(ME_QUERY, {
    onCompleted(data) {
      if (!data.me) {
        localStorage.clear();
        navigate("/auth/login");
      }
      setUser(data.me);
    },
    onError() {
      localStorage.clear();
      navigate("/auth/login");
    },
  });

  if (loading) {
    return <LoadingOverlay visible opacity={100} />;
  }

  if (user && !loading && !user.roles?.includes(UserRole.Admin)) {
    window.location.href =
      "/error?error=Forbidden&message=You are not allowed to access this page";
  } else {
    return <Outlet />;
  }
};

const RecruiterRouteProtection = () => {
  const [user, setUser] = useAtom(userAtom);
  const navigate = useNavigate();

  const { loading } = useQuery<{ me: User }>(ME_QUERY, {
    onCompleted(data) {
      if (!data.me) {
        localStorage.clear();
        navigate("/auth/login");
        return;
      }
      setUser(data.me);
    },
    onError() {
      localStorage.clear();
      navigate("/auth/login");
    },
  });

  if (loading) {
    return <LoadingOverlay visible opacity={100} />;
  }

  if (user && !loading && !user.roles?.includes(UserRole.Recruiter)) {
    window.location.href =
      "/error?error=Forbidden&message=You are not allowed to access this page";
  } else {
    return <Outlet />;
  }
};

export const rootRouter = createBrowserRouter([
  {
    path: "",
    element: <HomePage />,
  },
  {
    path: "admin",
    element: <AdminRouteProtection />,
    children: adminPortalRouter,
  },
  {
    path: "app",
    element: <RecruiterRouteProtection />,
    children: appPortalRouter,
  },
  {
    path: "auth/login",
    element: <LoginPage />,
  },
  {
    path: "auth/forget-password",
    element: <ForgetPasswordPage />,
  },
  {
    path: "auth/reset-password",
    element: <ResetPasswordPage />,
  },
  {
    path: "direct-login",
    element: <DirectLogin />,
  },
  {
    path: "error",
    element: <ErrorPage />,
  },
  {
    path: "*",
    element: <NotFoundPage />,
  },
]);
