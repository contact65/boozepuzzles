import Head from "next/head";
import React from "react";
import { InfinitySpin } from "react-loader-spinner";

const Loader = () => {
  return (
    <>
      <Head>
        <title>Loading...</title>
      </Head>
      <div
        style={{ height: "100vh" }}
        className="d-flex justify-content-center align-items-center"
      >
        <div>
          <InfinitySpin width="200" color="#EC018C" />
        </div>
      </div>
    </>
  );
};

export default Loader;
