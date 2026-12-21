import CouponExpiresPage from "@/components/pages/offers/CouponExpiresPage";
import PrivateRoute from "@/routes/privateRoute";
import Head from "next/head";

const CouponExpires = () => {
  return (
    <>
      <Head>
        <title>Redeem Offer - Booze Brothers</title>
      </Head>
      <PrivateRoute>
        <CouponExpiresPage />;
      </PrivateRoute>
    </>
  );
};

export default CouponExpires;
