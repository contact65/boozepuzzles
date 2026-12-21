import "bootstrap/dist/css/bootstrap.min.css";
import NextNProgress from "nextjs-progressbar";
import "@/styles/App.scss";
import { QueryClient, QueryClientProvider } from "react-query";
import { Provider as ReduxProvider } from "react-redux";
import { store } from "../../redux/store";
import { Toaster } from "react-hot-toast";
export default function App({ Component, pageProps }) {
  const getLayout = Component.getLayout ?? ((page) => page);
  const queryClient = new QueryClient();
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <ReduxProvider store={store}>
          <NextNProgress color="#EC018C" />
          <Toaster />
          <Component {...pageProps} />
        </ReduxProvider>
      </QueryClientProvider>
    </>
  );
}
