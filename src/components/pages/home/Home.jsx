import Header from "../../Header";
/* import Search from "./components/Search"; */

const HomePage = ({ posts }) => {
  return (
    <>
      <Header />
      <div className="container mb-3" style={{ zIndex: "999" }}>
        {/*    <Search /> */}
        <iframe
          src="https://widgets.bokun.io/online-sales/f4178d34-acb9-4d81-9d9e-1198608a78c2/product-list/72492"
          frameborder="0"
          style={{
            height: "calc(100dvh - 150px)",
            width: "100%",
          }}
        ></iframe>
        {/* <iframe
					src="https://widgets.bokun.io/assets/javascripts/apps/build/BokunWidgetsLoader.js?bookingChannelUUID=f4178d34-acb9-4d81-9d9e-1198608a78c2"
					frameborder="0"
					style={{
						height: "50dvh",
						width: "100%",
					}}
				></iframe> */}
      </div>
      {/* <BlogPosts posts={posts} /> */}
      {/* <CTA /> */}
    </>
  );
};

export default HomePage;
