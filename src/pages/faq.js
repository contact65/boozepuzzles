import FaqsPage from "@/components/pages/faqs/FaqsPage";
import PrivateRoute from "@/routes/privateRoute";
import Head from "next/head";

const Faq = () => {
  return (
    <>
      <Head>
        <title>Booze Brothers</title>
      </Head>
      <PrivateRoute>
        <FaqsPage />
      </PrivateRoute>
    </>
  );
};

export default Faq;
