/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @next/next/no-img-element */
import { errorToast, loadingToast, successToast } from "@/utls/toasts/toasts";
import { useEffect, useState } from "react";
import { Modal } from "react-bootstrap";
import { useCookies } from "react-cookie";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import uploadImage from "../../firebase/useFirebase";
import {
  useCreateOfferMutation,
  useUpdateOfferMutation,
} from "../../redux/api/admin/OfferApiSlice";
import CustomTypingSelect from "./CustomTypingSelect";
import {
  AddonIcon,
  CalendarIcon,
  ClearIcon,
  Clock,
  Description,
  DolarIcon,
  FilterIcon,
  PromoIcon,
} from "./Icons";
import Input from "./Input";
import { ImageUpload } from "./imageUpload";

const OfferModal = ({ show, setShow, data, setData, modalId, refetch }) => {
  const [expiresInDate, setExpiresInDate] = useState(new Date());
  const [files, setFiles] = useState([]);
  const [cookie] = useCookies("user");
  const [imageUploading, setImageUploading] = useState(false);

  // if data.items is undefined, set it to array to avoid error
  if (!data?.items) {
    setData({ ...data, items: [{ title: "", time: "", quantity: "" }] });
  }
  useEffect(() => {
    setData({ ...data, image: files[0] });
  }, [files]);

  const [createOffer, { isError, isLoading, isSuccess, reset }] =
    useCreateOfferMutation();
  const [
    updateOffer,
    {
      isError: isUpdateError,
      isLoading: isUpdateLoading,
      isSuccess: isUpdateSuccess,
      reset: updateReset,
    },
  ] = useUpdateOfferMutation();

  // On Click of submit button
  const handleSubmit = async (e) => {
    e.preventDefault();

    //Validation if category not found!
    if (!data.category) {
      errorToast("Please select a category!");
      return;
    }

    //Validation if items not found!
    if (!data?.items?.length) {
      errorToast("Please add items!");
      return;
    }

    //Validation if delivery_method is "Delivery Only" then coupon is required!
    /* if (data?.delivery_method === "online" && !data?.coupon_code) {
      errorToast("Please add coupon code!");
      return;
    } */

    //Validation if items have but any of them is empty!
    if (data?.items?.some((item) => !item.title /* || !item.quantity */)) {
      errorToast("Please fill all the items value!");
      return;
    }

    if (modalId) {
      //check if image is updated or not
      if (data?.image?.size) {
        //Image is updated
        // uploading image to firebase and updating an offer
        setImageUploading(true);
        const imgURl = await uploadImage(data.image, setImageUploading);

        if (imgURl) {
          updateOffer({
            token: cookie?.token,
            data: { ...data, image: imgURl },
            id: modalId,
          });
        } else {
          errorToast("Image upload failed!");
        }
      } else {
        //Image is not update
        //updating offer
        updateOffer({
          token: cookie?.token,
          data: { ...data, image: data?.image?.url },
          id: modalId,
        });
      }
    } else {
      if (!data?.image) {
        errorToast("Please upload an image!");
        return;
      }
      // uploading image to firebase and creating an offer
      setImageUploading(true);
      const imgURl = await uploadImage(data.image, setImageUploading);

      if (imgURl) {
        createOffer({
          token: cookie?.token,
          data: { ...data, image: imgURl },
        });
      } else {
        errorToast("Image upload failed!");
      }
    }
  };

  //Some alert as per response
  if (isSuccess || isUpdateSuccess) {
    if (isSuccess) {
      successToast("Offer created successfully.");
    } else {
      successToast("Offer updated successfully.");
    }
    setShow(false);
    refetch();
  }
  if (isError || isUpdateError) {
    errorToast("Something went wrong!");
    reset();
    updateReset();
  }

  if (imageUploading) {
    loadingToast("Uploading Image...");
  }
  if (isLoading || isUpdateLoading) {
    loadingToast("Creating Offer...");
  }

  //expiring system addding
  const [expireSystem, setExpireSystem] = useState("");

  useEffect(() => {
    if (expireSystem.category === "Never Expires") {
      setData({
        ...data,
        expire_at: new Date("12-12-2050"),
      });
    }
  }, [expireSystem]);

  return (
    <>
      <Modal show={show} size={"xl"}>
        <>
          <div className="modal-header">
            <h4 className="modal-title">
              {modalId ? "Update Offer" : "Create an Offer"}
            </h4>
            <button
              type="button"
              className="btn-close"
              onClick={() => setShow(false)}
              aria-label="Close"
              style={{ boxShadow: "none" }}
            ></button>
          </div>
          <div className="modal-body p-xl-4">
            <form onSubmit={handleSubmit} className="px-4 py-3">
              <label className="form-label form--label">
                Upload offer Banner Image
              </label>
              <ImageUpload
                image={data?.image}
                files={files}
                setFiles={setFiles}
              />
              <br />
              <br />
              <div className="row g-4">
                <div className="col-sm-6">
                  <Input
                    type="text"
                    label="Title"
                    icon={<AddonIcon width="30px" />}
                    value={data?.title}
                    onChange={(e) =>
                      setData({ ...data, title: e.target.value })
                    }
                    required
                  />
                </div>
                <div
                  className={
                    expireSystem.category === "Limited Time"
                      ? "col-sm-3"
                      : "col-sm-6"
                  }
                >
                  <CustomTypingSelect
                    setData={setExpireSystem}
                    label="Expires System"
                    value={expireSystem}
                    categories={[
                      {
                        label: "Limited Time",
                        value: "Limited Time",
                      },
                      {
                        label: "Never Expires",
                        value: "Never Expires",
                      },
                    ]}
                  />
                </div>
                {expireSystem.category === "Limited Time" && (
                  <div className="col-sm-3">
                    <label className="form-label form--label">Expires in</label>
                    <div className="position-relative" style={{ zIndex: "99" }}>
                      <span className="input-left-icon">
                        <CalendarIcon />
                      </span>

                      <DatePicker
                        required
                        value={data?.expire_at}
                        selected={expiresInDate}
                        minDate={new Date()}
                        className="form-control-2 w-100"
                        onChange={(date) => {
                          setExpiresInDate(date);
                          setData({
                            ...data,
                            expire_at: date,
                          });
                        }}
                      />
                    </div>
                  </div>
                )}
                <div className="col-sm-12">
                  <Input
                    textarea
                    label="Description"
                    icon={<Description />}
                    value={data?.description}
                    height={"100px"}
                    onChange={(e) =>
                      setData({
                        ...data,
                        description: e.target.value,
                      })
                    }
                    required
                  />
                </div>
                <div className="col-sm-6">
                  <Input
                    type="number"
                    label="Price"
                    icon={<DolarIcon />}
                    value={data?.price}
                    onChange={(e) =>
                      setData({ ...data, price: e.target.value })
                    }
                    /* required */
                  />
                </div>
                {/* <div className="col-sm-6">
                  <Input
                    type="number"
                    label="Minimum Order Amount"
                    icon={<DolarIcon />}
                    value={data?.min_order_value}
                    onChange={(e) =>
                      setData({
                        ...data,
                        min_order_value: e.target.value,
                      })
                    }
                    required
                  />
                </div> */}
                <div className="col-sm-6">
                  <CustomTypingSelect
                    setData={setData}
                    label="Select Category"
                    data={data}
                    value={data?.category}
                    categories={[
                      {
                        label: "Restaurants",
                        value: "Restaurants",
                      },
                      {
                        label: "Shopping",
                        value: "Shopping",
                      },
                      {
                        label: "Desserts",
                        value: "Desserts",
                      },
                      {
                        label: "Beauty",
                        value: "Beauty",
                      },
                      {
                        label: "Bars",
                        value: "Bars",
                      },
                      {
                        label: "Clubs",
                        value: "Clubs",
                      },
                      {
                        label: "Others",
                        value: "Others",
                      },
                    ]}
                  />
                </div>
                <div className="col-sm-6">
                  <Input
                    options={[
                      {
                        value: "online",
                        name: "Online",
                      },
                      {
                        value: "in-person",
                        name: "In-person (special)",
                      },
                      {
                        value: "in-person2",
                        name: "In-person (weekly)",
                      },
                    ]}
                    label="Offer Type"
                    icon={<FilterIcon />}
                    value={data?.delivery_method}
                    onChange={(e) =>
                      setData({
                        ...data,
                        delivery_method: e.target.value,
                      })
                    }
                    required
                  />
                </div>
                {data?.delivery_method === "online" && (
                  <>
                    <div className="col-sm-6">
                      <Input
                        /*  required={true} */
                        label="Coupon Code"
                        icon={<PromoIcon width={30} />}
                        value={data?.coupon_code}
                        onChange={(e) =>
                          setData({
                            ...data,
                            coupon_code: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div className="col-sm-12">
                      <Input
                        type={"url"}
                        required={true}
                        label="Online Offer Website Link"
                        icon={<AddonIcon width="30px" />}
                        value={data?.online_offer_website_link}
                        onChange={(e) =>
                          setData({
                            ...data,
                            online_offer_website_link: e.target.value,
                          })
                        }
                      />
                    </div>
                  </>
                )}
                {data?.delivery_method !== "online" && (
                  <>
                    <div className="col-sm-6">
                      <Input
                        label="Photos & Directions Link"
                        icon={<AddonIcon width="30px" />}
                        value={data?.photos_directions_link}
                        onChange={(e) =>
                          setData({
                            ...data,
                            photos_directions_link: e.target.value,
                          })
                        }
                      />
                    </div>
                  </>
                )}
                <div className="search-filter-item pb-4">
                  <h6 className="m-0 font-medium mb-3">Day of the week</h6>
                  <div className="d-flex flex-wrap gap-2">
                    {days.map((item, index) => (
                      <div className="days-filter-item" key={index}>
                        <input
                          type="checkbox"
                          id={item.value}
                          name={item.value}
                          value={item.value}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setData({
                                ...data,
                                days: [...data.days, e.target.value],
                              });
                            } else {
                              setData({
                                ...data,
                                days: data.days.filter(
                                  (item) => item !== e.target.value
                                ),
                              });
                            }
                          }}
                        />
                        <label htmlFor={item.value} className="m-0">
                          {item.label}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="col-sm-12">
                  {/* addons */}
                  <h6 className="addon-name text-base">Items</h6>
                  {data?.items?.map((addon, index) => {
                    return (
                      <div className="row g-4 mb-3" key={index}>
                        <div className="col-sm-6">
                          <Input
                            type="text"
                            label="Product Name"
                            placeholder="Ex : Burgers"
                            icon={<AddonIcon width="30px" />}
                            value={addon?.title}
                            onChange={(e) =>
                              setData({
                                ...data,
                                items: data?.items?.map((item, i) =>
                                  i === index
                                    ? {
                                        ...item,
                                        title: e.target.value,
                                      }
                                    : item
                                ),
                              })
                            }
                          />
                        </div>
                        {/* <div className="col-sm-4">
                          <Input
                            type="number"
                            label="Quantity"
                            placeholder="Ex : 100"
                            icon={<FilterIcon width="30px" />}
                            value={addon?.quantity}
                            onChange={(e) =>
                              setData({
                                ...data,
                                items: data?.items?.map((item, i) =>
                                  i === index
                                    ? {
                                        ...item,
                                        quantity: e.target.value,
                                      }
                                    : item
                                ),
                              })
                            }
                          />
                        </div> */}
                        <div className="col-sm-6">
                          <div className="d-flex align-items-center">
                            <div className="w-0 flex-grow-1">
                              <Input
                                type="number"
                                label="Processing Time (in minutes)"
                                placeholder="Ex : 5"
                                icon={<Clock />}
                                value={addon?.time}
                                onChange={(e) =>
                                  setData({
                                    ...data,
                                    items: data?.items?.map((item, i) =>
                                      i === index
                                        ? {
                                            ...item,
                                            time: e.target.value,
                                          }
                                        : item
                                    ),
                                  })
                                }
                              />
                            </div>
                            {/* delete addon button */}
                            <button
                              type="button"
                              className="no-gutter mt-4 ms-2"
                              onClick={() =>
                                setData({
                                  ...data,
                                  items: data?.items?.filter(
                                    (item, i) => i !== index
                                  ),
                                })
                              }
                            >
                              <ClearIcon color="red" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                  {/* add new addon button */}
                  <div className="">
                    <button
                      type="button"
                      className="btn-outline-base"
                      onClick={() =>
                        setData({
                          ...data,
                          items: [...data?.items, { title: "", time: "" }],
                        })
                      }
                    >
                      Add New Item
                    </button>
                  </div>
                </div>
                <div className="col-sm-12 d-flex justify-content-end">
                  <button
                    disabled={isLoading || imageUploading}
                    type="submit"
                    className="header-btn rounded px-5 border-0"
                  >
                    {modalId ? "Update" : "Create"}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </>
      </Modal>
    </>
  );
};

export default OfferModal;

const days = [
  {
    value: "Sunday",
    label: "Su",
  },
  {
    value: "Monday",
    label: "Mon",
  },
  {
    value: "Tuesday",
    label: "Tue",
  },
  {
    value: "Wednesday",
    label: "Wed",
  },
  {
    value: "Thursday",
    label: "Thu",
  },
  {
    value: "Friday",
    label: "Fri",
  },
  {
    value: "Saturday",
    label: "Sa",
  },
];
