/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useState } from "react";
import { useCookies } from "react-cookie";
import { useLoginViaTokenQuery } from "../../redux/api/AuthApiSlice";
import logo from "../assets/img/logo.png";
import { ClearIcon, HamburgerIcon } from "./Icons";

const Header = () => {
	const [open, setOpen] = useState(false);
	const [cookies, setCookie] = useCookies(["user"]);
	const { data: user, isLoading } = useLoginViaTokenQuery(cookies.token);

	const isUser = user?.data?.email;

	return (
		<>
			<header className={`header-section ${open ? "active" : ""}`}>
				<div className="container">
					<div className="header-wrapper">
						<button className="no-gutter" onClick={() => setOpen(!open)}>
							{open ? <ClearIcon /> : <HamburgerIcon />}
						</button>
						<Link href="/">
							<img src={logo.src} alt="logo" />
						</Link>
					</div>
				</div>
				<div className={`menu ${open ? "active" : ""}`}>
					<div className="container">
						<ul>
							{data.map((item, index) => (
								<li key={index}>
									<Link href={item.url} onClick={() => setOpen(!open)}>
										{item.title}
									</Link>
								</li>
							))}
						</ul>
						<Link
							href={"/login"}
							className="header-btn"
							onClick={() =>
								cookies?.token
									? setCookie("token", null)
									: setOpen(!open)
							}
						>
							{isUser ? "Sign Out" : "Get Started"}
						</Link>
					</div>
				</div>
			</header>
		</>
	);
};

const data = [
	{
		title: "Puzzles",
		url: "/puzzles?puzz=0",
	},
	{
		title: "More Tours",
		url: "/",
	},
	{
		title: "Offers",
		url: "/offers",
	},
	{
		title: "FAQ",
		url: "/faq",
	},
];

export default Header;
