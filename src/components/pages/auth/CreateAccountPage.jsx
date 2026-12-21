/* eslint-disable react/no-unescaped-entities */
import { EMail, Lock, UserIcons } from "@/components/Icons";
import Input from "@/components/Input";
import { errorToast, successToast } from "@/utls/toasts/toasts";
import Link from "next/link";
import { useRouter } from "next/router";
import { useState } from "react";
import { useCreateUserMutation } from "../../../../redux/api/AuthApiSlice";
import AccountLayout from "./AccountLayout";

const LoginPage = () => {
	const [createUser, { error, isLoading, isSuccess, isError, data, reset }] =
		useCreateUserMutation();
	const router = useRouter();
	const [signupData, setSignupData] = useState({
		first_name: "",
		last_name: "",
		email: "",
		confirmation_code: "",
	});

	const [formError, setFormError] = useState({
		email: "",
		password: "",
	});
	function isEmail(emailAdress) {
		let regex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;

		if (emailAdress.match(regex)) return true;
		else return false;
	}
	const handleSubmit = (e) => {
		e.preventDefault();

		//check first_name and last_name is empty
		if (signupData.first_name === "" || signupData.last_name === "") {
			errorToast("First Name and Last Name is required!");
			return;
		}

		if (!signupData.email) {
			errorToast("Please enter your email address");
			return;
		}
		if (isEmail(signupData.email)) {
			setFormError({
				...formError,
				email: "",
			});
		} else {
			setFormError({
				...formError,
				email: "You’ve entered an incorrect email. Please try again",
			});
			return;
		}

		//Confirmation code is required
		if (signupData.confirmation_code === "") {
			errorToast("Confirmation Code is required!");
			return;
		}

		createUser(signupData);
	};

	if (isSuccess) {
		if (data.success) {
			successToast("Account Created Successfully, Redirecting...");
			reset();
			router.push("/login");
		}
	}

	if (isError) {
		errorToast(error?.data?.error);
		if (error?.data?.error === "Invalid Redemption Code!") {
			setFormError({
				...formError,
				password:
					"You've entered code incorrect below are potential reasons",
			});
		} else {
			setFormError({
				...formError,
				password: "",
			});
		}
		reset();
	}

	return (
		<>
			<AccountLayout>
				<form onSubmit={handleSubmit}>
					<div className="row g-3">
						<div className="col-12">
							<Input
								onChange={(e) =>
									setSignupData({
										...signupData,
										first_name: e.target.value,
									})
								}
								label="First Name"
								placeholder="First Name"
								icon={<UserIcons />}
							/>
						</div>
						<div className="col-12">
							<Input
								onChange={(e) =>
									setSignupData({
										...signupData,
										last_name: e.target.value,
									})
								}
								label="Last Name"
								placeholder="Last Name"
								icon={<UserIcons />}
							/>
						</div>
						<div className="col-12">
							<Input
								onChange={(e) => {
									setSignupData({
										...signupData,
										email: e.target.value,
									});
									if (formError.email) {
										if (isEmail(e.target.value))
											setFormError({
												...formError,
												email: "",
											});
									}
								}}
								label="Email"
								placeholder="Email address"
								icon={<EMail />}
								error={formError.email}
							/>
						</div>
						<div className="col-12">
							<Input
								onChange={(e) =>
									setSignupData({
										...signupData,
										confirmation_code: e.target.value,
									})
								}
								label="Redemption Code"
								type="password"
								placeholder="Redemption Code"
								icon={<Lock />}
								error={formError.password}
							/>
						</div>
						{formError.password ? (
							<div className="col-12">
								<div className="potential-code">
									<ol>
										<li>
											Haven't received the code{" "}
											<Link className="text-base" href="">
												Request Code
											</Link>{" "}
										</li>
										<li>Added extra space while writing the code</li>
									</ol>
								</div>
							</div>
						) : (
							""
						)}
					</div>
					<div className="mt-4">
						<button
							disabled={isLoading ? true : false}
							className="header-btn w-100 border-0"
						>
							{isLoading ? "Account Creating..." : "Create Account"}
						</button>
					</div>
				</form>
			</AccountLayout>
		</>
	);
};

export default LoginPage;
