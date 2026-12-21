/* eslint-disable @next/next/no-img-element */
import DashboardLayout from "@/components/DashboardLayout";
import { Ellipsis, SearchIcon } from "@/components/Icons";
import MakeAdminModal from "@/components/MakeAdminModal";
import AdminRoute from "@/routes/adminRoutes";
import Loader from "@/utls/loader";
import { errorToast, loadingToast, successToast } from "@/utls/toasts/toasts";
import Head from "next/head";
import { useEffect, useState } from "react";
import { DropdownMenu, DropdownToggle } from "react-bootstrap";
import Dropdown from "react-bootstrap/Dropdown";
import { useCookies } from "react-cookie";
import ResponsivePagination from "react-responsive-pagination";
import {
  useDeleteUserMutation,
  useGetUsersQuery,
  useRemoveAdminMutation,
  useUpdateUserRoleMutation,
} from "../../../redux/api/admin/UserApiSlice";

const Dashboard = () => {
  const [show, setShow] = useState(false);
  const [cookie] = useCookies(["user"]);
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState("");
  const [rawSearch, setRawSearch] = useState("");

  const { data, isFetching } = useGetUsersQuery([
    cookie.token,
    currentPage,
    10,
    search,
  ]);

  const [deleteUser, { isLoading, isError, error, isSuccess, reset }] =
    useDeleteUserMutation();
  if (isLoading) loadingToast("Deleting User...");
  if (isError) {
    errorToast(error?.data?.error);
    reset();
  }
  if (isSuccess) successToast("User Deleted Successfully!");

  const handleDeleteUser = async (userId) => {
    const confirmation = window.confirm("Are you sure you want to delete?");
    if (confirmation) {
      deleteUser({ token: cookie?.token, userId });
    }
  };

  //Update user role to admin

  const [
    updateRole,
    {
      isLoading: isUserUpdateLoading,
      isSuccess: isUserUpdateSuccess,
      isError: isUserUpdateError,
      reset: isUserUpdateReset,
      status,
    },
  ] = useUpdateUserRoleMutation();

  if (isUserUpdateLoading) loadingToast("Updating User...");
  if (isUserUpdateError) {
    errorToast("Something went wrong!");
    isUserUpdateReset();
    setShow(false);
  }

  if (isUserUpdateSuccess) {
    successToast("User Role Updated Successfully!");
    isUserUpdateReset();
  }

  useEffect(() => {
    if (isUserUpdateSuccess) {
      setShow(false);
    }
  }, [status, isUserUpdateSuccess]);

  const [userId, setUserId] = useState("");

  //Remove from Admin
  const [
    deleteAdmin,
    {
      isSuccess: isDeleteAdminSuccess,
      isError: isdeleteAdminError,
      isLoading: isDeleteAdminLoading,
      reset: isDeleteAdminReset,
    },
  ] = useRemoveAdminMutation();

  if (isDeleteAdminLoading) loadingToast("Updating User...");
  if (isdeleteAdminError) {
    errorToast("Something went wrong!");
    isDeleteAdminReset();
  }
  if (isDeleteAdminSuccess) successToast("User Role Updated Successfully!");

  const removeFromAdmin = (userId) => {
    const confirmation = window.confirm(
      "Are you sure you want to remove from admin?"
    );

    if (confirmation) {
      deleteAdmin({ token: cookie?.token, userId });
    }
  };

  const resetSearch = () => {
    setRawSearch("");
    setSearch("");
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setSearch(rawSearch);
  };
  return (
    <AdminRoute>
      <Head>
        <title>Users - Booze Brothers</title>
      </Head>
      <DashboardLayout title="Users">
        {isFetching ? (
          <Loader />
        ) : (
          <>
            <div className="d-flex flex-wrap gap-3 justify-content-between mb-3">
              <form
                className="search-form flex-grow-1"
                style={{ maxWidth: "550px" }}
              >
                <div className="d-flex flex-wrap gap-3">
                  <div className="search-form-group search-form-group-2 before-hide flex-grow-1">
                    <input
                      value={rawSearch}
                      onChange={(e) => setRawSearch(e.target.value)}
                      placeholder="Search user via email"
                      type="text"
                      className="form-control form--control-2 bg-white"
                    />
                    <button className="no-gutter search-icon" type="submit">
                      <SearchIcon />
                    </button>
                  </div>
                  <button
                    onClick={handleSearch}
                    className="header-btn border-0 rounded py-0 px-4"
                    type="submit"
                    style={{ height: "48px" }}
                  >
                    Search
                  </button>
                  {search && (
                    <button
                      onClick={resetSearch}
                      className="header-btn border-0 rounded py-0 px-4"
                      type="submit"
                      style={{ height: "48px" }}
                    >
                      Reset
                    </button>
                  )}
                </div>
              </form>
            </div>
            <div className="table-wrapper">
              <div className="table-responsive">
                <table className="table __table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Booking ID</th>
                      <th>Phone Number</th>
                      <th>Coupon Used</th>
                      <th>Registration date</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data?.data?.map((item, i) => (
                      <tr key={item?._id}>
                        <td>
                          <h6 className="m-0" style={{ whiteSpace: "nowrap" }}>
                            {item?.firstName} {item?.lastName}
                            {item?.role === "admin" && (
                              <span className="badge __badge badge-danger badge-sm">
                                {item?.role}
                              </span>
                            )}
                          </h6>
                        </td>
                        <td>{item?.email}</td>
                        <td>{item?.bookingId ? item?.bookingId : "N/A"}</td>
                        <td>{item?.phoneNumber ? item?.phoneNumber : "N/A"}</td>
                        <td>
                          <div className="ms-4">
                            <span className="__badge badge badge-success">
                              {item?.offers_used?.length}
                            </span>
                          </div>
                        </td>
                        <td>{new Date(item?.createdAt).toDateString()}</td>
                        <td>
                          <Dropdown className="dropdown">
                            <DropdownToggle
                              className="no-gutter border-0 bg-transparent"
                              type="button"
                            >
                              <Ellipsis />
                            </DropdownToggle>
                            <DropdownMenu right className="dropdown-menu">
                              <ul>
                                {item?.role !== "admin" && (
                                  <li>
                                    <a
                                      className="dropdown-item"
                                      href="#0"
                                      onClick={() => {
                                        setShow(true);
                                        setUserId(item?._id);
                                      }}
                                    >
                                      Make Admin
                                    </a>
                                  </li>
                                )}
                                {item?.role === "admin" && (
                                  <li>
                                    <a
                                      className="dropdown-item"
                                      href="#0"
                                      onClick={() => removeFromAdmin(item?._id)}
                                    >
                                      Remove From Admin
                                    </a>
                                  </li>
                                )}
                                <li>
                                  <button
                                    onClick={() => handleDeleteUser(item?._id)}
                                    className="dropdown-item"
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
                  <tbody>
                    <tr>
                      <td colSpan={12} className="__pagination">
                        <ResponsivePagination
                          current={currentPage}
                          total={data?.totalPages}
                          onPageChange={setCurrentPage}
                        />
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <MakeAdminModal
              userId={userId}
              updateFunc={updateRole}
              show={show}
              setShow={setShow}
              token={cookie?.token}
            />
          </>
        )}
      </DashboardLayout>
    </AdminRoute>
  );
};

export default Dashboard;
