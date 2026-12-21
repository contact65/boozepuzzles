import OfferDetails from "@/components/pages/offers/OfferDetails";
import Head from "next/head";
import { useRouter } from "next/router";
import { useCookies } from "react-cookie";
import { useGetUserSingleOfferMutation } from "../../../redux/api/OfferApiSlice";
import Loader from "@/utls/loader";
import ErrorPage from "../404";
import PrivateRoute from "@/routes/privateRoute";
import { useEffect } from "react";

const Offers = () => {
  const router = useRouter();
  const { id } = router.query;
  const [cookie] = useCookies(["user"]);
  const [getSingleOffer, { data, isLoading, isError }] =
    useGetUserSingleOfferMutation();

  useEffect(() => {
    if (id) {
      getSingleOffer([cookie?.token, id]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (isLoading) return <Loader />;
  if (isError) return <ErrorPage />;

  return (
    <>
      <Head>
        <title>{data?.data?.title} - Booze Brothers</title>
      </Head>
      <PrivateRoute>
        <OfferDetails offer={data?.data} />
      </PrivateRoute>
    </>
  );
};

export default Offers;
