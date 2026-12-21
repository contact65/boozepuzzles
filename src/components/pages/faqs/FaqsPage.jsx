import Header from '@/components/Header';
import { FaqClose, FaqOpen } from '@/components/Icons';
import { Accordion } from 'react-bootstrap';
import { useGetUserSideFaqsQuery } from '../../../../redux/api/UtlApiSlice';
import { useCookies } from 'react-cookie';
import Loader from '@/utls/loader';
import { errorToast } from '@/utls/toasts/toasts';
import Link from 'next/link';

const FaqsPage = () => {
  const [cookie] = useCookies(['user']);
  const { data, isLoading, isError } = useGetUserSideFaqsQuery(cookie?.token);

  if (isLoading) return <Loader />;
  if (isError) {
    errorToast();
  }

  return (
    <>
      <Header />
      <div className='container'>
        <h4 className='mb-3'>FAQ&#39;s</h4>
        <FaqItems id='faqs-items' data={data?.data} />
        <div className='mt-4 text-center fs-16'>
          <div className='secondary-card-bordered text-center mb-3'>
            <h6 className='font-bold mb-2'>Still Need Help?</h6>
            <p>
              Email us at{' '}
              <span className='text-base'>info@boozebrothers.com</span>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};
const FaqItems = ({ data }) => {
  return (
    <Accordion defaultActiveKey='0'>
      {data?.map(({ question, answer }, i) => (
        <Accordion.Item eventKey={i} key={i}>
          <Accordion.Header>
            <span className='me-2'>{question} </span>
            <span className='plus ms-auto'>
              <FaqOpen />
            </span>
            <span className='minus ms-auto'>
              <FaqClose />
            </span>
          </Accordion.Header>
          <Accordion.Body>
            {answer && (
              <p>
                {answer}{' '}
                {/* <a href={link} className="text-base">
                  {linkText}
                </a>{" "} */}
              </p>
            )}
          </Accordion.Body>
        </Accordion.Item>
      ))}
    </Accordion>
  );
};

export default FaqsPage;
