/* eslint-disable react/no-unescaped-entities */
/* eslint-disable @next/next/no-img-element */
import Header from '@/components/Header';
import { BackIcon /* OfferImgIcon */ } from '@/components/Icons';
/* import { getLeftDays } from "@/utls/utls"; */
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';
import { useCookies } from 'react-cookie';
/* import { Modal } from "react-bootstrap"; */
import ornaments from '../../../assets/img/offer/offerShape.svg';
import { useRecordOfferEventMutation } from '../../../../redux/api/AnalyticsApiSlice';
import Loader from '@/utls/loader';

const OfferDetails = ({ offer }) => {
  const [cookie] = useCookies(['user']);
  const [show, setShow] = useState(false);
  const [copied, setCopied] = useState(false);
  const router = useRouter();

  const [recordOfferEvent, { data, isLoading, isError, error }] =
    useRecordOfferEventMutation();

  useEffect(() => {
    if (cookie.token && offer?._id) {
      recordOfferEvent({
        token: cookie.token,
        eventType: 'offerClick',
        offerId: offer._id,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cookie.token, offer?._id]);

  if (isLoading) return <Loader />;
  if (isError) return console.log(error);

  const handleCopy = () => {
    navigator.clipboard.writeText(offer?.coupon_code);
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  const handleOfferRedemption = () => {
    if (cookie.token && offer?._id) {
      recordOfferEvent({
        token: cookie.token,
        eventType: 'offerRedeemed',
        offerId: offer._id,
      });
    }
  };

  return (
    <>
      <Header />
      <div className='container'>
        <div className='mb-3'>
          <Link href='/offers' className='no-gutter'>
            <BackIcon />
          </Link>
        </div>
        <div className='offer-box mb-36'>
          <div className='img-part'>
            <img src={offer?.image} alt='' />
            {/* <div
              className='ornaments'
              style={{
                background: `url(${ornaments.src}) repeat center center / contain`,
                height: '27px',
                width: '100%',
                zIndex: '1',
              }}
            ></div> */}
          </div>
          <div className='content-part'>
            <div className='fs-12 text-uppercase text-base mb-2 font-bold'>
              {offer?.delivery_method === 'in-person'
                ? 'Special '
                : offer?.delivery_method === 'in-person2'
                ? 'Weekly '
                : 'Online '}
              Offer
            </div>
            <div className='d-flex gap-4 align-items-center justify-content-between mb-4'>
              <h6 className='title m-0'>{offer?.title}</h6>
              {offer?.price && (
                <h4 className='price m-0 text-base'>${offer?.price}</h4>
              )}
            </div>
            <ul className='offer-info'>
              {offer?.items?.map((item, index) => (
                <li key={index}>
                  <div> <span style={{ fontSize:"20px"}}>•</span>
                  <span>
                    
                    {item?.quantity}&nbsp; &nbsp; {item?.title}
                  </span></div>
                 
                  {item?.time && (
                    <small>
                      {item?.time} {item?.time === 1 ? 'min' : 'mins'}
                    </small>
                  )}
                </li>
              ))}
            </ul>
            {offer?.delivery_method === 'online' && offer?.coupon_code ? (
              <button
                className='w-100 btn mb-3 coupon-outline-btn py-12px'
                onClick={() => handleCopy()}
              >
                {copied ? 'COPIED' : offer?.coupon_code}
              </button>
            ) : (
              ''
            )}
            {offer?.delivery_method === 'online' ? (
              <div className='d-flex align-items-center justify-content-center gap-2'>
                {offer?.coupon_code && (
                  <button
                    className='border-0 w-100 header-btn py-12px spacial-btn-x38D'
                    onClick={() => {
                      handleOfferRedemption();
                      handleCopy();
                    }}
                  >
                    Copy promo code
                  </button>
                )}
                <button
                  className='border-0 w-100 header-btn py-12px spacial-btn-x38D'
                  onClick={() =>
                    window.open(offer?.online_offer_website_link, '_blank')
                  }
                >
                  Visit website
                </button>
              </div>
            ) : offer?.delivery_method === 'in-person' ? (
              <>
                <button
                  className='border-0 w-100 header-btn py-12px'
                  onClick={() => {
                    handleOfferRedemption();
                    setShow(false);
                    router.push(`/offers/redeem/${offer?._id}`);
                  }}
                >
                  Redeem
                </button>
                <button
                  className='border-0 w-100 header-btn py-12px btn-outline mt-2 see-border-outline'
                  onClick={() =>
                    window.open(offer?.photos_directions_link, '_blank')
                  }
                >
                  See Photos & Directions
                </button>
              </>
            ) : (
              <button
                className='border-0 w-100 header-btn py-12px'
                onClick={() =>
                  window.open(offer?.photos_directions_link, '_blank')
                }
              >
                See Photos & Directions
              </button>
            )}
          </div>
        </div>
        <p className='m-0'>{offer?.description}</p>
      </div>
      <div className='pb-4' />
      {/* <RedeemModal offer={offer} show={show} setShow={setShow} /> */}
    </>
  );
};

/* const RedeemModal = ({ show, setShow, offer }) => {
  
  return (
    <>
      <Modal
        show={show}
        onHide={() => setShow(false)}
        centered
        className="offer-modal"
      >
        <Modal.Body>
          <div className="w-100 text-center pt-4">
            <div className="mb-3">
              <OfferImgIcon />
            </div>
            <div style={{ maxWidth: "211px" }} className="mx-auto">
              <h6 className="title">
                This offer will expire in {getLeftDays(offer?.expire_at)}{" "}
                {getLeftDays(offer?.expire_at) === 1 ? "day" : "days"}.
              </h6>
              <p className="mt-2 mb-3">
                Please continue if you’re ready to redeem this in the
                restaurant.
              </p>
            </div>
            <button
              className="header-btn border-0 w-100 py-12px"
              onClick={() => {
                setShow(false);
                router.push(`/offers/redeem/${offer?._id}`);
              }}
            >
              Redeem
            </button>

            <button
              className="btn no-gutter w-100 font-bold py-12px"
              onClick={() => setShow(false)}
              style={{ color: "#4C5980" }}
            >
              Close
            </button>
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
}; */

export default OfferDetails;
