import Header from "@/components/Header";
import { SuccessRedeemOffer } from "@/components/Icons";
import Loader from "@/utls/loader";
import { errorToast, successToast } from "@/utls/toasts/toasts";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Modal } from "react-bootstrap";
import { CircularProgressbar } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import { useCookies } from "react-cookie";
import { useTimer } from "react-timer-hook";
import {
  useDeleteOfferMutation,
  useInitiateRedeemMutation,
  useLoginViaTokenQuery,
  useRedeemMutation,
} from "../../../../redux/api/AuthApiSlice";

const CouponExpiresPage = ({ offerId }) => {
  const [show, setShow] = useState(false);
  const [cookie] = useCookies(["user"]);
  const { data: userData } = useLoginViaTokenQuery(cookie.token);

  //Click on Active btn
  const [initiateRedeem, { isLoading, isSuccess }] =
    useInitiateRedeemMutation();
  const redeemOffer = userData?.data?.offers_used?.find(
    (offer) => offer.offer_id === offerId
  );

  const { minutes, seconds } = useTimer({
    expiryTimestamp: redeemOffer?.used_at,
  });
  const parchant = (minutes / 15) * 100;

  if (isSuccess) {
    successToast("Offer Activated Successfully.");
  }

  //Click On Redeem
  const [
    redeemAOffer,
    {
      isLoading: isRedeemLoading,
      isSuccess: isRedeemSuccess,
      isError,
      error,
      reset,
    },
  ] = useRedeemMutation();

  if (isRedeemSuccess) {
    successToast("Offer Redeemed Successfully.");
    setShow(true);
    reset();
  }

  if (isError) {
    errorToast(error?.data?.error);
  }

  //Click On Cancel btn
  const [
    cancelOffer,
    {
      isSuccess: isCancelSuccess,
      isError: isCancelError,
      error: errorCancelOffer,
      isLoading: cancelOfferLoading,
    },
  ] = useDeleteOfferMutation();

  if (isCancelSuccess) {
    successToast("Offer Cancelled Successfully.");
  }

  if (isCancelError) {
    errorToast(errorCancelOffer?.data?.error);
  }

  //If Offer is already expired
  const currentTime = new Date().getTime();
  const expireTime = redeemOffer?.used_at;
  const isExpired = currentTime > expireTime;

  return (
    <>
      <Header />
      {isLoading || isRedeemLoading || cancelOfferLoading ? (
        <Loader />
      ) : (
        <section className="coupon-expires">
          <div className="text-center mb-5">
            <br />
            <br />
            <div className="mb-3 text-base font-bold text-uppercase">
              {redeemOffer?.status === "redeemed"
                ? "Offer already redeemed"
                : isExpired
                ? "Offer Expired"
                : "Active Offer"}
            </div>
            {!isExpired && (
              <h1
                className="mx-auto"
                style={{ maxWidth: "255px", marginBottom: "38px" }}
              >
                {redeemOffer?.status === "initiated"
                  ? "Your offer will be expired in"
                  : redeemOffer?.status === "redeemed"
                  ? "This Offer Is Already Redeemed"
                  : "Your offer will be expired in 15 minutes upon activation."}
              </h1>
            )}
            {isExpired ? (
              <div className="__progress">
                <CircularProgressbar value={100} strokeWidth={6} />
                <div className="center-txt">
                  <h2>EXPIRED</h2>
                </div>
              </div>
            ) : redeemOffer?.status === "initiated" ? (
              <div className="__progress">
                <CircularProgressbar value={parchant} strokeWidth={6} />
                <div className="center-txt">
                  <h2>
                    {minutes} : {seconds}
                    <br />
                    {/* {minutes === 1 ? "min" : "mins"} */} min
                  </h2>
                  <div>Time Left</div>
                </div>
              </div>
            ) : (
              <div className="__progress">
                <CircularProgressbar value={100} strokeWidth={6} />
                <div className="center-txt">
                  <h2>
                    {redeemOffer?.status === "redeemed"
                      ? "REDEEMED"
                      : `15 mins`}
                  </h2>
                </div>
              </div>
            )}
          </div>
          <div className="mt-auto">
            <div className="container">
              {redeemOffer?.status === "initiated" && !isExpired ? (
                <button
                  onClick={() => redeemAOffer([cookie.token, offerId])}
                  className="header-btn border-0 w-100 mb-2"
                >
                  Redeem
                </button>
              ) : (
                !redeemOffer && (
                  <button
                    onClick={() => {
                      initiateRedeem([cookie.token, offerId]);
                      window.location.reload();
                    }}
                    className="header-btn border-0 w-100 mb-2"
                  >
                    Activate
                  </button>
                )
              )}
              {redeemOffer?.status === "initiated" && !isExpired && (
                <button
                  onClick={() => cancelOffer([cookie.token, offerId])}
                  className="header-btn btn-cancel border-0 w-100"
                >
                  Cancel this coupon
                </button>
              )}
            </div>
          </div>

          <SuccessOfferModal show={show} setShow={setShow} />
        </section>
      )}
    </>
  );
};

export const SuccessOfferModal = ({ show, setShow }) => {
  const router = useRouter();
  return (
    <>
      <Modal
        show={show}
        onHide={() => setShow(false)}
        centered
        className="offer-modal"
      >
        <Modal.Body>
          <div className="w-100 text-center pt-4 pb-2">
            <div className="mb-3">
              <SuccessRedeemOffer />
            </div>
            <div style={{ maxWidth: "211px" }} className="mx-auto">
              <h6 className="title mb-4">
                Yay! You’ve successfully used your Booze Bro offer.
              </h6>
            </div>
            <button
              className="header-btn border-0 w-100 py-12px"
              onClick={() => {
                setShow(false);
                router.push("/offers");
              }}
            >
              Close
            </button>
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
};

export default CouponExpiresPage;
