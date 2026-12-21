/* eslint-disable @next/next/no-img-element */
import Header from '@/components/Header';
import { Clock, PromoIcon2 } from '@/components/Icons';
import Loader from '@/utls/loader';
import { getLeftDays } from '@/utls/utls';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';
import { useGetUserOffersMutation } from '../../../../redux/api/OfferApiSlice';
import Search from '../home/components/Search';

const OfferPage = () => {
  const [cookie] = useCookies(['user']);
  const [filterData, setFilterData] = useState({
    day: [],
    offerType: '',
    selectType: [],
  });
  const [finalFilterData, setFinalFilterData] = useState({
    day: [],
    offerType: '',
    selectType: [],
  });

  const [getOffers, { data, isLoading, isError, error }] =
    useGetUserOffersMutation();

  useEffect(() => {
    getOffers({ token: cookie.token, filterData: finalFilterData });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finalFilterData, cookie.token]);

  if (isLoading) return <Loader />;
  if (isError) return console.log(error);

  const handleFilter = (e) => {
    e.preventDefault();
    setFinalFilterData(filterData);
  };

  return (
    <>
      <Header />
      <div className='container'>
        <h4 className='mb-3'>Offers</h4>
      </div>
      <div className='container mb-3' style={{ zIndex: '999' }}>
        {/* <ReactSelect
            name="colors"
            options={[
              {
                value: "Restaurant",
                label: "Restaurant",
              },
              { value: "Shop", label: "Shop" },
              { value: "Other", label: "Other" },
            ]}
            className="basic-multi-select"
            classNamePrefix="select"
          /> */}
        <Search
          handleFilter={handleFilter}
          filterData={filterData}
          setFilterData={setFilterData}
          setFinalFilterData={setFinalFilterData}
        />
      </div>
      <div className='container'>
        {/* <div className="ask-promo">
					<PromoIcon2 />
					<h6 className="m-0">Have a promo code?</h6>
				</div> */}
        <div className='promo-text'>
          {data?.data?.length} {data?.data?.length === 1 ? 'Offer' : 'Offers'}{' '}
          available
        </div>
        <div className='promo-wrapper'>
          {data?.data?.map((item, index) => (
            <div className='promo-item' key={index}>
              <Link className='link' href={`/offers/${item?._id}`} />
              <div className='promo-img'>
                <img src={item?.image} alt='promo' />
              </div>
              <div className='promo-content'>
                <h6 className='title'>{item.title}</h6>
                <div>
                  {getLeftDays(item?.expire_at) < 500 && (
                    <span className='expire'>
                      Expires in <Clock />{' '}
                      <span>
                        {getLeftDays(item?.expire_at)}{' '}
                        {getLeftDays(item?.expire_at) === 1 ? 'day' : 'days'}
                      </span>
                    </span>
                  )}
                  <span
                    className={`badge ${
                      item?.delivery_method === 'online'
                        ? 'bg-warning'
                        : 'bg-secondary'
                    }`}
                  >
                    {item?.delivery_method === 'in-person2'
                      ? 'in-person'
                      : item?.delivery_method}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default OfferPage;
