/* eslint-disable @next/next/no-img-element */
import DashboardLayout from "@/components/DashboardLayout";
import { Ellipsis } from "@/components/Icons";
import PuzzlesModal from "@/components/PuzzlesModal";
import AdminRoute from "@/routes/adminRoutes";
import Head from "next/head";
import Link from "next/link";
import { useState } from "react";
import { Dropdown, DropdownMenu, DropdownToggle } from "react-bootstrap";
import {
  useDeletePuzzleMutation,
  useGetPuzzlesQuery,
} from "../../../redux/api/admin/PuzzleApiSlice";
import { useCookies } from "react-cookie";
import Loader from "@/utls/loader";
import { errorToast, loadingToast, successToast } from "@/utls/toasts/toasts";

const Puzzles = () => {
  const [show, setShow] = useState(false);
  const [editData, setEditData] = useState({});
  const [modalId, setModalId] = useState(null);

  //Getting user token from cookie
  const [cookie] = useCookies(["user"]);

  //Handling delete operations
  const [
    deletePuzzle,
    {
      isLoading: isdeleting,
      isSuccess: isDeleteSuccess,
      isError: isDeleteError,
      reset,
    },
  ] = useDeletePuzzleMutation();

  const handleDelete = (id) => {
    const confirm = window.confirm(
      "Are you sure you want to delete this puzzle?"
    );
    if (!confirm) return;
    deletePuzzle({ token: cookie.token, id });
  };

  //When deleting
  if (isdeleting) {
    loadingToast("Deleting puzzle...");
  }
  if (isDeleteSuccess) {
    successToast("Puzzle deleted successfully!");
  }
  if (isDeleteError) {
    errorToast("Something went wrong!");
    reset();
  }

  //Handling data fetching operations
  const { data, isLoading, isError, error } = useGetPuzzlesQuery(cookie.token);
  const handleResetData = () => {
    setEditData({});
    setModalId(null);
    setTimeout(() => {
      setShow(true);
    }, 200);
  };

  const handleModal = (id) => {
    setModalId(id);
    setEditData(data?.data?.find((item) => item._id === id));
    setTimeout(() => {
      setShow(true);
    }, 200);
  };

  //Some conditionals
  //When loading
  if (isLoading) {
    return <Loader />;
  }

  //When error
  if (isError) {
    errorToast(error.error || error.message || "Something went wrong!");
  }
  return (
    <AdminRoute>
      <Head>
        <title>Users - Booze Brothers</title>
      </Head>
      <DashboardLayout title="Puzzles">
        <div className="d-flex flex-wrap gap-3 justify-content-between mb-3">
          <h3 className="m-0">Current Puzzles</h3>
          <button
            className="header-btn border-0 py-0 px-4 rounded ms-auto"
            type="submit"
            style={{ height: "48px" }}
            onClick={() => {
              handleResetData();
            }}
          >
            Create New Puzzles
          </button>
        </div>
        <>
          <div className="table-wrapper p-4">
            <div className="table-responsive">
              <table className="table __table" style={{ minWidth: "740px" }}>
                <thead>
                  <tr>
                    <th className="ps-0">Title</th>
                    <th>Instructions</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <PaginatedItems
                  handleDelete={handleDelete}
                  handleModal={handleModal}
                  data={data?.data}
                />
              </table>
            </div>
          </div>
          <PuzzlesModal
            show={show}
            setShow={setShow}
            data={editData}
            setData={setEditData}
            modalId={modalId}
          />
        </>
      </DashboardLayout>
    </AdminRoute>
  );
};
function PaginatedItems({ data, handleModal, handleDelete }) {
  return (
    <>
      {data?.map(({ _id, instructions, title }, i) => (
        <tr key={_id}>
          <td>
            <div>
              <p className="text-dark">{title}</p>
            </div>
          </td>
          <td>
            <div className="d-flex gap-2 flex-column py-3">
              {instructions.map((item, index) => (
                <div key={item._id}>
                  {index + 1}. {item.title}
                </div>
              ))}
            </div>
          </td>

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
                  <li>
                    <a
                      className="dropdown-item"
                      href="#0"
                      onClick={() => handleModal(_id)}
                    >
                      Edit
                    </a>
                  </li>
                  <li>
                    <button
                      onClick={() => handleDelete(_id)}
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
    </>
  );
}

export default Puzzles;
