import CreateAccountPage from "@/components/pages/auth/CreateAccountPage";
import Head from "next/head";

const Login = () => {
	return (
		<>
			<Head>
				<title>Booze Brothers - Login</title>
			</Head>
			{/* <LoginPage /> */}
			<CreateAccountPage />
		</>
	);
};

export default Login;
