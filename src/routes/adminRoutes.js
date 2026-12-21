import Loader from "@/utls/loader";
import { useCookies } from "react-cookie";
import { useLoginViaTokenQuery } from "../../redux/api/AuthApiSlice";
import { useRouter } from "next/router";
import { useEffect } from "react";

const AdminRoute = ({ children }) => {
  const [cookies] = useCookies(["user"]); // initializing state
  const router = useRouter();
  const { data, isLoading } = useLoginViaTokenQuery(cookies.token);

  useEffect(() => {
    if (!cookies.token) {
      setTimeout(() => {
        router.push(`/`);
      }, 200);
    }
  }, [cookies.token]);

  if (isLoading) {
    return <Loader />;
  }

  if (!isLoading && !data?.success | (data?.data?.role !== "admin")) {
    router.push(`/login`);
  }

  if (!isLoading && data?.success && data?.data?.role === "admin") {
    return <>{children}</>;
  }
};
export default AdminRoute;
