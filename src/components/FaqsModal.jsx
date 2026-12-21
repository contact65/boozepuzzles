import { useEffect, useState } from "react";
import { Modal } from "react-bootstrap";
import { AnswerIcon, DeskIcon, QuestionIcon } from "./Icons";
import Input from "./Input";
import {
  useCreateFaqMutation,
  useGetFaqsQuery,
  useModifyFaqMutation,
} from "../../redux/api/admin/FaqApiSlice";
import { errorToast, loadingToast, successToast } from "@/utls/toasts/toasts";
import { useCookies } from "react-cookie";

const FaqsModal = ({ show, setShow, data, token }) => {
  const [cookie] = useCookies(["user"]);
  const { refetch } = useGetFaqsQuery(cookie?.token);
  const [formInfo, setFormInfo] = useState({
    _id: "",
    question: "",
    answer: "",
    order: "",
  });

  const [createFaq, { isLoading, isSuccess, isError, error, reset }] =
    useCreateFaqMutation();
  const [
    modiFyFaq,
    {
      isLoading: isLoadingModify,
      isSuccess: isSuccessModify,
      reset: resetModify,
      isError: isErrorModify,
      error: erorModify,
    },
  ] = useModifyFaqMutation();

  console.log({
    isLoading: isLoadingModify,
    isSuccess: isSuccessModify,
    reset: resetModify,
    isError: isErrorModify,
    error: erorModify,
  });

  useEffect(() => {
    if (data) {
      setFormInfo({
        ...data,
      });
    }
  }, [data]);

  //Handle Submit for Create and Edit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (data) {
      modiFyFaq({
        data: {
          question: formInfo.question,
          answer: formInfo.answer,
          order: formInfo.order,
        },
        token,
        id: data._id,
      });
      setFormInfo({
        question: "",
        answer: "",
        order: "",
      });
    } else {
      createFaq({
        data: {
          question: formInfo.question,
          answer: formInfo.answer,
          order: formInfo.order,
        },
        token,
      });
    }
    setFormInfo({
      question: "",
      answer: "",
    });
    setShow(false);
  };

  //Condition for Create
  if (isLoading) loadingToast("Creating FAQ...");
  if (isSuccess) {
    successToast("FAQ Created Successfully");
    refetch();
  }
  if (isError) {
    errorToast(error?.data?.error);
    reset();
  }

  //Condition for Edit
  if (isLoadingModify) loadingToast("Modifying FAQ...");
  if (isSuccessModify) {
    successToast("FAQ Modified Successfully");
    resetModify();
    refetch();
  }
  if (isErrorModify) {
    errorToast(erorModify?.data?.error);
    resetModify();
  }

  return (
    <Modal show={show} onHide={() => setShow(false)}>
      <>
        <div className="modal-header">
          <h5 className="modal-title">
            {data ? "Update FAQs" : "Add New FAQs"}
          </h5>
          <button
            type="button"
            className="btn-close"
            onClick={() => setShow(false)}
            aria-label="Close"
            style={{ boxShadow: "none" }}
          ></button>
        </div>
        <div className="modal-body p-xl-4">
          <form onSubmit={handleSubmit}>
            <div className="row g-4">
              <div className="col-sm-12">
                <Input
                  value={formInfo.question}
                  onChange={(e) =>
                    setFormInfo({
                      ...formInfo,
                      question: e.target.value,
                    })
                  }
                  label="Question"
                  icon={<QuestionIcon />}
                />
              </div>
              <div className="col-sm-12">
                <Input
                  label="Answer"
                  textarea
                  height="120px"
                  value={formInfo.answer}
                  onChange={(e) =>
                    setFormInfo({
                      ...formInfo,
                      answer: e.target.value,
                    })
                  }
                  icon={<AnswerIcon />}
                />
              </div>
              <div className="col-sm-4">
                <Input
                  type="number"
                  value={formInfo.order}
                  onChange={(e) =>
                    setFormInfo({
                      ...formInfo,
                      order: e.target.value,
                    })
                  }
                  placeholder="1,2,3,4,5,6..."
                  label="Order"
                  icon={<DeskIcon />}
                />
              </div>
              <div className="col-sm-12 d-flex justify-content-end">
                <button
                  type="submit"
                  className="header-btn rounded px-4 py-2 border-0"
                >
                  {data ? "Update Faqs" : "Add Faqs"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </>
    </Modal>
  );
};

export default FaqsModal;
