import Loader from "@/utls/loader";
import { useCookies } from "react-cookie";
import { useLoginViaTokenQuery } from "../../redux/api/AuthApiSlice";
import { useEffect } from "react";
import { useRouter } from "next/router";

const PrivateRoute = ({ children }) => {
  const [cookies] = useCookies(["user"]); // initializing state
  const router = useRouter();
  const { data, isLoading } = useLoginViaTokenQuery(cookies.token);

  useEffect(() => {
    if (!cookies.token) {
      setTimeout(() => {
        router.push(`/login`);
      }, 200);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cookies.token]);

  if (isLoading) {
    return <Loader />;
  }

  if (!isLoading && !data?.success) {
    router.push(`/login`);
  }

  if (!isLoading && data?.success && data?.data?.role) {
    return <>{children}</>;
  }
};

export default PrivateRoute;
