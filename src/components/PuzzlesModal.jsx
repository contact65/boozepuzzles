/* eslint-disable @next/next/no-img-element */
import { Modal } from "react-bootstrap";
import { AnswerIcon, ClearIcon } from "./Icons";
import Input from "./Input";

import "react-datepicker/dist/react-datepicker.css";
import { useCookies } from "react-cookie";
import {
  useCreatePuzzleMutation,
  useModifyPuzzleMutation,
} from "../../redux/api/admin/PuzzleApiSlice";
import { errorToast, loadingToast, successToast } from "@/utls/toasts/toasts";

const PuzzlesModal = ({ show, setShow, data, setData, modalId }) => {
  //getting user token from cookie
  const [cookie] = useCookies(["user"]);

  //Declareing useCreatePuzzleMutation
  const [createPuzzle, { isLoading, isError, isSuccess, error, reset }] =
    useCreatePuzzleMutation();

  const [
    updatePuzzle,
    {
      isLoading: isUpdateLoading,
      isError: isUpdateError,
      isSuccess: isUpdateSuccess,
      error: updateError,
      reset: updateReset,
    },
  ] = useModifyPuzzleMutation();
  // handle submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (modalId) {
      updatePuzzle({ data, token: cookie.token, id: modalId });
    } else {
      createPuzzle({ data, token: cookie.token });
    }
  };

  // if data.items is undefined, set it to array to avoid error
  if (!data?.instructions) {
    setData({ ...data, instructions: [{ title: "" }] });
  }

  //handle success
  if (isSuccess) {
    successToast("Puzzle Created Successfully");
    setShow(false);
    reset();
  }

  //handle error
  if (isError) {
    errorToast(error?.error?.message || "Something went wrong"), reset();
  }

  // handle loading
  if (isLoading) {
    loadingToast("Creating Puzzle...");
  }

  //handle update success
  if (isUpdateSuccess) {
    successToast("Puzzle Updated Successfully");
    setShow(false);
    updateReset();
  }

  //handle update error
  if (isUpdateError) {
    errorToast(updateError?.error?.message || "Something went wrong"),
      updateReset();
    reset();
  }

  // handle update loading
  if (isUpdateLoading) {
    loadingToast("Updating Puzzle...");
  }

  return (
    <>
      <Modal show={show} onHide={() => setShow(false)}>
        <>
          <div className="modal-header">
            <h4 className="modal-title">
              {modalId ? "Update Puzzle" : "Create New Puzzles"}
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
              <div className="row g-4">
                <div className="col-sm-12">
                  <Input
                    type="text"
                    label="Title"
                    placeholder="Ex :  Indulge Your Sweet Tooth Challenge!"
                    icon={<AnswerIcon width="30px" />}
                    value={data?.title}
                    onChange={(e) =>
                      setData({ ...data, title: e.target.value })
                    }
                  />
                </div>
                <div className="col-sm-12">
                  <Input
                    type="text"
                    label="Puzzle"
                    placeholder="Ex :  https://puzzel.org/en/crossword/embed?p=-Ng8qnsiLkcd5Xj55E8J"
                    icon={<AnswerIcon width="30px" />}
                    value={data?.puzzle}
                    onChange={(e) =>
                      setData({ ...data, puzzle: e.target.value })
                    }
                  />
                </div>
                <div className="col-sm-12">
                  {/* addons */}
                  <h6 className="addon-name text-base">Instructions</h6>
                  {data?.instructions?.map((addon, index) => {
                    return (
                      <div className="row g-4 mb-3" key={index}>
                        <div className="col-sm-12">
                          <div className="d-flex align-items-center">
                            <div className="w-0 flex-grow-1">
                              <Input
                                type="text"
                                placeholder="Ex : Instruction"
                                icon={
                                  <>
                                    <button
                                      className="no-gutter ms-2"
                                      type="button"
                                    >
                                      {index + 1}.
                                    </button>{" "}
                                  </>
                                }
                                value={addon?.title}
                                onChange={(e) =>
                                  setData({
                                    ...data,
                                    instructions: data?.instructions?.map(
                                      (item, i) =>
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
                            {/* delete addon button */}
                            <button
                              type="button"
                              className="no-gutter ms-2"
                              onClick={() =>
                                setData({
                                  ...data,
                                  instructions: data?.instructions?.filter(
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
                          instructions: [...data?.instructions, { title: "" }],
                        })
                      }
                    >
                      Add More
                    </button>
                  </div>
                </div>
                <div className="col-sm-12 d-flex justify-content-end">
                  <button
                    type="submit"
                    className="header-btn rounded px-5 border-0"
                  >
                    Confirm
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

export default PuzzlesModal;
