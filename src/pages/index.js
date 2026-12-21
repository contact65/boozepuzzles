import HomePage from "@/components/pages/home/Home";
import PrivateRoute from "@/routes/privateRoute";
import Head from "next/head";

export default function Home() {
  return (
    <>
      <Head>
        <title>Booze Brothers</title>
      </Head>
      <PrivateRoute>
        <HomePage />
      </PrivateRoute>
    </>
  );
}
/* 
export async function getStaticProps() {
	const res = await fetch(
		"https://widgets.bokun.io/widgets/f4178d34-acb9-4d81-9d9e-1198608a78c2/search?currency=USD&sessionId=a0366395-dfba-4b2d-ba44-2b85aa17ba7d&lang=en_GB",
		{
			method: "POST",
			body: JSON.stringify({
				textFilter: {
					text: "",
					wildcard: true,
				},
				page: 1,
				pageSize: 24,
				sortOrder: "ASC",
				sortField: "PRODUCT_LIST_ORDER",
				productListIds: [70322],
			}),
			headers: {
				"Content-Type": "application/json",
			},
		}
	);
	const posts = await res.json();

	return {
		props: {
			posts: posts.items,
		},
		revalidate: 10, // In seconds
	};
}
 */
