import axios from "axios";
export const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
const MainApi = axios.create({
	baseURL: baseUrl,
});
MainApi.interceptors.request.use(function (config) {
	let token = undefined;
	if (typeof window !== "undefined") {
		token = localStorage.getItem("token");
	}
});
export default MainApi;
