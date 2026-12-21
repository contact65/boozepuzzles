/* eslint-disable @next/next/no-img-element */
import DashboardLayout from "@/components/DashboardLayout";
import { Ellipsis, SearchIcon } from "@/components/Icons";
import OfferModal from "@/components/OfferModal";
import AdminRoute from "@/routes/adminRoutes";
import Loader from "@/utls/loader";
import { errorToast, loadingToast, successToast } from "@/utls/toasts/toasts";
import { getLeftDays } from "@/utls/utls";
import Head from "next/head";
import { useState } from "react";
import { Dropdown, DropdownMenu, DropdownToggle } from "react-bootstrap";
import { useCookies } from "react-cookie";
import ResponsivePagination from "react-responsive-pagination";
import {
  useDeleteOfferMutation,
  useGetOffersQuery,
} from "../../../redux/api/admin/OfferApiSlice";
const Offers = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [show, setShow] = useState(false);
  const [editData, setEditData] = useState([]);
  const [modalId, setModalId] = useState(null);
  const [cookie] = useCookies(["user"]);
  const [search, setSearch] = useState("");
  const [rawSearch, setRawSearch] = useState("");

  const handleResetData = () => {
    setModalId(null);
    setEditData({
      title: "",
      image: "",
      price: "",
      delivery_method: "in-person",
      expire_at: "",
      /* min_order_value: "", */
      items: [
        {
          title: "",
          time: "",
          quantity: "",
        },
      ],
      category: "",
      coupon: "",
      days: [],
      photos_directions_link: "",
      online_offer_website_link: "",
    });
    setTimeout(() => {
      setShow(true);
    }, 200);
  };

  const { data, isFetching, refetch } = useGetOffersQuery([
    cookie.token,
    currentPage,
    10,
    search,
  ]);

  const resetSearch = () => {
    setRawSearch("");
    setSearch("");
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setSearch(rawSearch);
  };

  const handleModal = (id) => {
    setModalId(id);
    setEditData(
      data?.data?.find((item) => {
        return item._id === id;
      })
    );
    setTimeout(() => {
      setShow(true);
    }, 200);
  };

  return (
    <AdminRoute>
      <Head>
        <title>Offers - Booze Brothers</title>
      </Head>
      <DashboardLayout title="Offers">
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
                      placeholder="Search offer via title"
                      type="text"
                      className="form-control form--control-2 bg-white"
                    />
                    <span className="no-gutter search-icon" type="submit">
                      <SearchIcon />
                    </span>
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
              <button
                className="header-btn border-0 py-0 px-4 rounded ms-auto"
                type="submit"
                style={{ height: "48px" }}
                onClick={() => {
                  handleResetData();
                }}
              >
                Create New Offer
              </button>
            </div>
            <div className="table-wrapper p-4">
              <div className="table-responsive">
                <table className="table __table" style={{ minWidth: "740px" }}>
                  <thead>
                    <tr>
                      <th>Offer Info</th>
                      <th>Total Used</th>
                      <th>Status</th>
                      <th>Delivery</th>
                      <th>Price</th>
                      <th>Expires in</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <PaginatedItems
                    refetch={refetch}
                    cookie={cookie}
                    setCurrentPage={setCurrentPage}
                    handleModal={handleModal}
                    data={data}
                    itemsPerPage={8}
                    currentPage={currentPage}
                  />
                </table>
              </div>
            </div>
            <OfferModal
              refetch={refetch}
              show={show}
              setShow={setShow}
              data={editData}
              setData={setEditData}
              modalId={modalId}
            />
          </>
        )}
      </DashboardLayout>
    </AdminRoute>
  );
};

const PaginatedItems = ({
  cookie,
  data,
  setCurrentPage,
  currentPage,
  handleModal,
  refetch,
}) => {
  const [deleteOffer, { isLoading, isError, isSuccess, error, reset }] =
    useDeleteOfferMutation();

  if (isSuccess) {
    successToast("Offer deleted successfully");
    refetch();
  }
  if (isError) {
    errorToast("Something went wrong!");
    reset();
  }
  if (isLoading) {
    loadingToast();
  }

  const handleDelete = (id) => {
    const confirm = window.confirm(
      "Are you sure you want to delete this offer?"
    );

    if (!confirm) return;
    deleteOffer({ token: cookie.token, id });
  };
  return (
    <>
      {data?.data?.map(
        (
          {
            _id,
            image,
            title,

            used_times,
            delivery_method,
            price,
            expire_at,
          },
          i
        ) => (
          <tr key={_id}>
            <td>
              <div className="media">
                <img src={image} alt="" />
                <div className="content">
                  <h6 className="m-0">{title}</h6>
                </div>
              </div>
            </td>
            <td>{used_times}</td>
            <td>
              <span
                className={`badge py-0 __badge badge-${
                  getLeftDays(expire_at) > 0 ? "success" : "danger"
                }`}
              >
                {getLeftDays(expire_at) > 0 ? "Active" : "Expired"}
              </span>
            </td>
            <td>
              <span
                className={`badge py-0 __badge badge-${
                  delivery_method == "online" ? "success" : "base"
                }`}
              >
                {delivery_method === "in-person"
                  ? "IN-PERSON	(Special )"
                  : delivery_method === "in-person2"
                  ? "IN-PERSON	(weekly)"
                  : delivery_method}
              </span>
            </td>

            <td>${price}</td>
            <td>
              {getLeftDays(expire_at)}{" "}
              {getLeftDays(expire_at) === 1 ? "Day" : "Days"}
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
        )
      )}
      <tbody>
        <tr>
          <td colSpan={12} className="__pagination">
            <ResponsivePagination
              current={currentPage}
              total={data?.total_pages}
              onPageChange={setCurrentPage}
            />
          </td>
        </tr>
      </tbody>
    </>
  );
};

export default Offers;
