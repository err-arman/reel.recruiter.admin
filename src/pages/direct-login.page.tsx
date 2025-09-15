import { Loader } from "@mantine/core";
import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

const DirectLogin = () => {
  const [queryStrings] = useSearchParams();
  const navigate = useNavigate();
  const token = queryStrings.get("access-token");

  useEffect(() => {
    if (token) {
      localStorage.setItem("accessToken", token);
      navigate("/");
    } else {
      navigate("/login");
    }
  });

  return (
    <div className="grid h-screen place-content-center">
      <Loader color="gray" size="xl" />
    </div>
  );
};

export default DirectLogin;
