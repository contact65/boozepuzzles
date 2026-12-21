import OfferPage from "@/components/pages/offers/OfferPage";
import PrivateRoute from "@/routes/privateRoute";
import Head from "next/head";

const Offers = () => {
  return (
    <>
      <Head>
        <title>Offers - Booze Brothers</title>
      </Head>
      <PrivateRoute>
        <OfferPage />
      </PrivateRoute>
    </>
  );
};

export default Offers;
