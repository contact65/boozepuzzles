import { useQuery } from "react-query";
import { demo_api_url } from "../../ApiRoute";
import MainApi from "../../MainApi";
const getReq = async () => {
	const { data } = await MainApi.get(demo_api_url);
	return data;
};

export default function useGetRequest() {
	return useQuery("demo-get-data ", getReq, {
		enabled: false,
	});
}
