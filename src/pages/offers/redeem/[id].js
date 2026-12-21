import CouponExpiresPage from "@/components/pages/offers/CouponExpiresPage";
import PrivateRoute from "@/routes/privateRoute";
import Head from "next/head";
import { useRouter } from "next/router";
import { useCookies } from "react-cookie";
import Loader from "@/utls/loader";
import ErrorPage from "@/pages/404";
import { useGetUserSingleOfferMutation } from "../../../../redux/api/OfferApiSlice";

const CouponExpires = () => {
  const router = useRouter();
  const { id } = router.query;
  const [cookie] = useCookies(["user"]);
  const { isLoading, isError } = useGetUserSingleOfferMutation([
    cookie?.token,
    id,
  ]);

  if (isLoading) return <Loader />;
  if (isError) return <ErrorPage />;
  return (
    <>
      <Head>
        <title>Redeem Offer - Booze Brothers</title>
      </Head>
      <PrivateRoute>
        <CouponExpiresPage offerId={id} />;
      </PrivateRoute>
    </>
  );
};

export default CouponExpires;
