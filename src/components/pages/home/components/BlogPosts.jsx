import { Clock, ReviewIcon } from "@/components/Icons";

const BlogPosts = ({ posts }) => {
	return (
		<section>
			<div className="blog-section pb-4">
				<div className="container">
					<div className="post-wrapper">
						{posts.map((item, index) => (
							<div className="post-item" key={index}>
								<a
									target="_blank"
									href={`https://widgets.bokun.io/online-sales/f4178d34-acb9-4d81-9d9e-1198608a78c2/experience/${item.id}`}
									className="link"
								/>
								<div className="post-img">
									<img src={item?.keyPhoto?.originalUrl} alt="post" />
								</div>
								<div className="post-content">
									<h6 className="title">{item.title}</h6>
									<span className="by">by {item?.vendor?.title}</span>
									{item?.tripadvisorReview?.numReviews && (
										<div className="d-flex align-items-center reviews">
											<span className="review-icon me-2">
												<ReviewIcon />
											</span>
											<span>
												{item?.tripadvisorReview?.numReviews}{" "}
												Reviews
											</span>
										</div>
									)}
									<p className="text">{item?.excerpt}</p>
									<div className="d-flex align-items-center justify-content-between">
										<span className="d-flex align-items-center gap-2 created">
											<Clock /> {item.durationText.slice(0, 3)}
										</span>
										<h4 className="price m-0">
											USD ${parseFloat(item?.price).toFixed(2)}
										</h4>
									</div>
								</div>
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	);
};

export default BlogPosts;
