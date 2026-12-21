import Head from "next/head";
import Link from "next/link";

const ErrorPage = () => {
  return (
    <>
      <Head>
        <title>404 Page Not Found!</title>
      </Head>
      <div id="notfound">
        <div className="notfound">
          <div className="notfound-404">
            <h1>Oops!</h1>
            <h2>404 - The Page can&apos;t be found</h2>
          </div>
          <Link href="/">Go TO Homepage</Link>
        </div>
      </div>
    </>
  );
};

export default ErrorPage;
