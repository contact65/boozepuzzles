import { useState } from "react";
import { Modal } from "react-bootstrap";
import { Lock } from "./Icons";
import Input from "./Input";

const MakeAdminModal = ({ show, setShow, updateFunc, userId, token }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    updateFunc({ token: token, userId: userId });
  };
  /* const [password, setPassword] = useState(""); */

  return (
    <Modal show={show} onHide={() => setShow(false)}>
      <>
        <div className="modal-header">
          <h5 className="modal-title">Make Admin Alert !!</h5>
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
              <div className="col-sm-12 text-center">
                <h4 className="text-danger">
                  If you promote this user to admin, he will be able to add,
                  create, update and delete all the data of the website.
                </h4>
              </div>
              {/* <div className="col-sm-12">
                <Input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword()}
                  label="Type your password to confirm"
                  icon={<Lock />}
                />
              </div> */}
              <div className="col-sm-12 d-flex justify-content-end">
                <button
                  type="submit"
                  className="header-btn rounded px-4 py-2 border-0"
                >
                  Confirm
                </button>
              </div>
            </div>
          </form>
        </div>
      </>
    </Modal>
  );
};

export default MakeAdminModal;
