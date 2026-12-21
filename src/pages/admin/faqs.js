import DashboardLayout from "@/components/DashboardLayout";
import FaqsModal from "@/components/FaqsModal";
import { Ellipsis } from "@/components/Icons";
import Head from "next/head";
import { useEffect, useState } from "react";
import { Dropdown, DropdownMenu, DropdownToggle } from "react-bootstrap";
import { useCookies } from "react-cookie";
import {
  useDeleteFaqMutation,
  useGetFaqsQuery,
} from "../../../redux/api/admin/FaqApiSlice";
import { errorToast, loadingToast, successToast } from "@/utls/toasts/toasts";
import AdminRoute from "@/routes/adminRoutes";
import Loader from "@/utls/loader";

const Faqs = () => {
  const [cookie] = useCookies(["user"]);
  const { data, isFetching } = useGetFaqsQuery(cookie?.token);
  const [show, setShow] = useState(false);
  const [activeId, setActiveId] = useState(null);
  const [existingData, setExistingData] = useState(
    data?.data?.find((item) => item._id === activeId)
  );

  const [deleteFaq, { isLoading, isError, error, isSuccess, reset }] =
    useDeleteFaqMutation();

  useEffect(() => {
    setExistingData(data?.data?.find((item) => item._id === activeId));
  }, [activeId, data?.data]);

  const handleDelete = async (id) => {
    const confirmation = window.confirm("Are you sure you want to delete?");
    if (confirmation) {
      deleteFaq({ token: cookie?.token, id });
    }
  };

  if (isLoading) loadingToast("Deleting Faq...");
  if (isSuccess) {
    successToast("Faq Deleted Successfully!");
    reset();
  }
  if (isError) {
    errorToast(error?.data?.error);
    reset();
  }

  return (
    <AdminRoute>
      <Head>
        <title>Admin Dashboard - Booze Brothers</title>
      </Head>
      <DashboardLayout title="FAQs">
        {isFetching ? (
          <Loader />
        ) : (
          <>
            <div className="d-flex justify-content-end mb-4">
              <button
                type="button"
                className="header-btn rounded px-4 py-2 border-0"
                onClick={() => {
                  setActiveId(null);
                  setTimeout(() => {
                    setShow(true);
                  }, 100);
                }}
              >
                Add New Faq
              </button>
            </div>
            <div className="table-wrapper">
              <div className="table-responsive">
                <table className="table __table">
                  <thead>
                    <tr>
                      <th>Question</th>
                      <th>Answer</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data?.data?.map((item, i) => (
                      <tr key={item._id}>
                        <td>
                          <h6 className="line-limit-2">{item?.question}</h6>
                        </td>
                        <td>
                          <div className="line-limit-2">{item?.answer}</div>
                        </td>
                        <td>
                          <Dropdown>
                            <DropdownToggle
                              className="no-gutter border-0 bg-transparent"
                              type="button"
                            >
                              <Ellipsis />
                            </DropdownToggle>
                            <DropdownMenu right className="dropdown-menu">
                              <ul>
                                <li>
                                  <a
                                    className="dropdown-item py-2"
                                    href="#0"
                                    onClick={() => {
                                      setActiveId(item?._id);
                                      setTimeout(() => {
                                        setShow(true);
                                      }, 100);
                                    }}
                                  >
                                    Edit
                                  </a>
                                </li>
                                <li>
                                  <button
                                    onClick={() => handleDelete(item._id)}
                                    className="dropdown-item py-2"
                                    href="#0"
                                  >
                                    Delete
                                  </button>
                                </li>
                              </ul>
                            </DropdownMenu>
                          </Dropdown>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <FaqsModal
              show={show}
              setShow={setShow}
              data={activeId == null ? null : existingData}
              token={cookie?.token}
            />
          </>
        )}
      </DashboardLayout>
    </AdminRoute>
  );
};

export default Faqs;
