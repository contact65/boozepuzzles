/* eslint-disable react/jsx-key */
/* eslint-disable @next/next/no-img-element */
/* eslint-disable react/no-unescaped-entities */
import Header from '@/components/Header';
import Loader from '@/utls/loader';
import { errorToast } from '@/utls/toasts/toasts';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';
import { useGetPuzzlesQuery } from '../../../../redux/api/PuzzlesApiSlice';
import Link from 'next/link';

const PuzzlesPage = () => {
  const [showComponent, setShowComponent] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [issuesOpen, setIssuesOpen] = useState(false);
  const [cookie] = useCookies(['user']);
  const { isError, isLoading, data } = useGetPuzzlesQuery(cookie?.token);

  const router = useRouter();
  //puzzles data

  useEffect(() => {
    setActiveIndex(parseInt(router.query.puzz));
  }, [router]);

  useEffect(() => {
    const delay = setTimeout(() => {
      setShowComponent(true);
    }, 300);
    return () => clearTimeout(delay);
  }, []);
  useEffect(() => {
    if (issuesOpen) {
      window.scrollTo(0, document.body.scrollHeight);
    }
  }, [issuesOpen]);

  if (!showComponent) {
    return;
  }

  if (isLoading) return <Loader />;
  if (isError) errorToast('Something went wrong while fetching puzzles');

  return (
    <>
      <Header />
      <div className='container'>
        <div className='text-center mb-32'>
          <br />
          <br />
          <div className='mb-3 text-base font-bold text-uppercase'>Puzzle</div>
          <h1
            className='mx-auto'
            style={{ maxWidth: '255px', marginBottom: '38px' }}
          >
            {activeIndex + 2 <= data?.data?.length
              ? `Solve the puzzle and proceed to round ${activeIndex + 2}`
              : 'Solve the puzzle and finish the game'}
          </h1>
        </div>
        <div className='secondary-card mb-3'>
          <div className='mb-2 text-base font-bold text-uppercase'>
            Challenge
          </div>
          <h6 className='font-bold mb-2'>{data?.data[activeIndex]?.title}</h6>
          <ol className='ps-3 text-2 mb-0'>
            {data?.data[activeIndex]?.instructions?.map((item) => (
              <li className='mb-1' key={item?._id}>
                {item?.title}
              </li>
            ))}
          </ol>
        </div>
        <div>
          <iframe
            src={data?.data[activeIndex]?.puzzle}
            width='100%'
            height={'600'}
            frameborder='0'
          ></iframe>
        </div>
      </div>
      <div className='mt-auto pb-3'>
        <div className='container'>
          <div className='button-group gap-2 mt-3'>
            {activeIndex > 0 && (
              <button
                className='header-btn border-0 w-0 flex-grow-1 mb-2'
                onClick={() => {
                  setActiveIndex(activeIndex - 1);
                  router.push(`/puzzles?puzz=${activeIndex - 1}`);
                }}
              >
                Previous Puzzle
              </button>
            )}
            {data?.data?.length - 1 !== activeIndex && (
              <button
                className='header-btn border-0 w-0 flex-grow-1 mb-2'
                onClick={() => {
                  setActiveIndex(activeIndex + 1);
                  router.push(`/puzzles?puzz=${activeIndex + 1}`);
                }}
              >
                Next Puzzle
              </button>
            )}
          </div>
          {/* <button
            className="header-btn btn-outline border-0 w-100"
            onClick={() => setIssuesOpen(!issuesOpen)}
          >
            Issues
          </button> */}
          {issuesOpen && (
            <div className='d-flex justify-content-between mt-20 text-2 fs-16'>
              <Link className='text-dark' href={'/faq'}>
                Location Closed
              </Link>
              <Link className='text-gray' href={'/faq'}>
                Can’t Solve Puzzle
              </Link>
            </div>
          )}

          <div className='mt-4 text-center fs-16'>
            <div className='text-center text-gray mt-auto pb-4 pt-3'>
              Having trouble?
            </div>
            <Link
              target='_blank'
              href='https://www.boozepuzzles.com/faq'
              className='text-base'
            >
              Check out FAQ
            </Link>{' '}
          </div>
        </div>
      </div>
    </>
  );
};

export default PuzzlesPage;
