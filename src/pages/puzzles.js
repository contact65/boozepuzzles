import PuzzlesPage from "@/components/pages/puzzles/Puzzles";
import PrivateRoute from "@/routes/privateRoute";
import Head from "next/head";

const Puzzles = () => {
  return (
    <>
      <Head>
        <title>Booze Brothers</title>

        <script
          type="text/javascript"
          src="https://widgets.bokun.io/assets/javascripts/apps/build/BokunWidgetsLoader.js?bookingCha
nnelUUID=f4178d34-acb9-4d81-9d9e-1198608a78c2"
          async
        ></script>
      </Head>
      <PrivateRoute>
        <PuzzlesPage />
      </PrivateRoute>
    </>
  );
};

export default Puzzles;
