/* eslint-disable @next/next/no-img-element */
import DashboardLayout from "@/components/DashboardLayout";
import { PartyBagIcon } from "@/components/Icons";
import Input from "@/components/Input";
import AdminRoute from "@/routes/adminRoutes";
import Head from "next/head";
import {
  useGetBagNumbersQuery,
  useUpdateBagNumberMutation,
} from "../../../redux/api/UtlApiSlice";
import Loader from "@/utls/loader";
import { errorToast, loadingToast, successToast } from "@/utls/toasts/toasts";
import { useCookies } from "react-cookie";
import { useEffect, useState } from "react";

const BagNumbers = () => {
  const [cookie] = useCookies(["user"]);
  const { isLoading, data, isError, error } = useGetBagNumbersQuery(
    cookie.token
  );
  const [
    updateNumber,
    { isLoading: updateIsLoading, isSuccess, isError: updateIsError, reset },
  ] = useUpdateBagNumberMutation();
  const [bagNumbers, setBagNumbers] = useState({
    start: 0,
    end: 0,
    id: 0,
  });

  if (isError) {
    errorToast(error?.data?.error);
  }

  useEffect(() => {
    if (data?.data?.length > 0) {
      setBagNumbers({
        start: data?.data[0]?.start,
        end: data?.data[0]?.end,
        id: data?.data[0]?._id,
      });
    }
  }, [data?.data]);

  if (isLoading) {
    return <Loader />;
  }

  if (updateIsLoading) {
    loadingToast("Updating Bag Number...");
  }
  if (isSuccess) {
    successToast("Bag Number Updated Successfully.");
    reset();
  }
  if (updateIsError) {
    errorToast("Something went wrong!");
    reset();
  }

  return (
    <AdminRoute>
      <Head>
        <title>Users - Booze Brothers</title>
      </Head>
      <DashboardLayout title="Bag Numbers">
        <div className="table-wrapper p-4">
          <h3 className="mb-3 pb-4">Registration Open for Bag Numbers</h3>
          <div className="row g-4">
            <div className="col-sm-6">
              <Input
                required
                label="Start Bag Number"
                placeholder="Start Bag Number"
                icon={<PartyBagIcon />}
                type="number"
                onChange={(e) =>
                  setBagNumbers({ ...bagNumbers, start: e.target.value })
                }
                value={bagNumbers.start}
              />
            </div>
            <div className="col-sm-6">
              <Input
                required
                label="End Bag Number"
                placeholder="End Bag Number"
                icon={<PartyBagIcon />}
                type="number"
                onChange={(e) =>
                  setBagNumbers({ ...bagNumbers, end: e.target.value })
                }
                value={bagNumbers.end}
              />
            </div>
            <div className="col-sm-12 text-end">
              <button
                className="header-btn border-0 py-0 px-4 rounded ms-auto"
                type="submit"
                style={{ height: "48px" }}
                onClick={() => {
                  updateNumber({
                    token: cookie.token,
                    bagId: bagNumbers.id,
                    data: { start: bagNumbers.start, end: bagNumbers.end },
                  });
                }}
              >
                Modify Bag Number
              </button>
            </div>
          </div>
        </div>
      </DashboardLayout>
    </AdminRoute>
  );
};
export default BagNumbers;
