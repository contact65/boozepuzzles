/* eslint-disable react/no-unescaped-entities */
import { EMail, Lock } from '@/components/Icons';
import Input from '@/components/Input';
import { errorToast, loadingToast, successToast } from '@/utls/toasts/toasts';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useState } from 'react';
import { useCookies } from 'react-cookie';
import { useLoginUserMutation } from '../../../../redux/api/AuthApiSlice';
import AccountLayout from './AccountLayout';
import Loader from '@/utls/loader';
import { useRecordWebsiteVisitMutation } from '../../../../redux/api/AnalyticsApiSlice';

const LoginPage = () => {
  const [loginData, setLoginData] = useState({
    email: '',
    password: '',
  });
  const [formError, setFormError] = useState({
    email: '',
    password: '',
  });

  const router = useRouter();
  const [cookie, setCookie] = useCookies(['user']);

  const [loginUser, { error, isLoading, isSuccess, isError, data, reset }] =
    useLoginUserMutation();

  const [
    recordWebsiteVisit,
    { analyticsData, isAnalyticsLoading, isAnalyticsError, analyticsError },
  ] = useRecordWebsiteVisitMutation();

  const handleWebsiteVisit = () => {
    recordWebsiteVisit();
  };

  if (isAnalyticsLoading) return <Loader />;
  if (isAnalyticsError) return console.log(error);

  function isEmail(emailAdress) {
    let regex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;

    if (emailAdress.match(regex)) return true;
    else return false;
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!loginData.email) {
      errorToast('Please enter your email address');
      return;
    }
    if (isEmail(loginData.email)) {
      setFormError({
        ...formError,
        email: '',
      });
    } else {
      setFormError({
        ...formError,
        email: 'You’ve entered an incorrect email. Please try again',
      });
      return;
    }
    if (!loginData.password) {
      errorToast('Please enter your redemption code');
      return;
    }
    loginUser(loginData);
  };

  if (isLoading) {
    loadingToast();
  }

  if (isSuccess) {
    if (data.success) {
      setCookie('token', data.token);
      successToast('Login Successfull, Redirecting...');
      handleWebsiteVisit();
      reset();
      router.push('/puzzles?puzz=0');
    }
  }

  if (isError) {
    errorToast(error?.data?.error);
    if (error?.data?.error === 'Invalid Confirmation Code!') {
      setFormError({
        ...formError,
        password: "You've entered code incorrect below are potential reasons",
      });
    } else {
      setFormError({
        ...formError,
        password: '',
      });
    }
    reset();
  }

  return (
    <>
      <AccountLayout>
        <form onSubmit={handleSubmit}>
          <div className='row g-3'>
            <div className='col-12'>
              <Input
                onChange={(e) => {
                  setLoginData({
                    ...loginData,
                    email: e.target.value,
                  });
                  if (formError.email) {
                    if (isEmail(e.target.value))
                      setFormError({
                        ...formError,
                        email: '',
                      });
                  }
                }}
                label='Email'
                placeholder='Email address'
                icon={<EMail />}
                error={formError.email}
              />
            </div>
            <div className='col-12'>
              <Input
                onChange={(e) =>
                  setLoginData({
                    ...loginData,
                    password: e.target.value,
                  })
                }
                label='Redemption code'
                type='password'
                placeholder='Redemption code'
                icon={<Lock />}
                error={formError.password}
              />
            </div>
            {formError.password ? (
              <div className='col-12'>
                <div className='potential-code'>
                  <ol>
                    <li>
                      Haven't received the code{' '}
                      <Link className='text-base' href=''>
                        Request Code
                      </Link>{' '}
                    </li>
                    <li>Added extra space while writing the code</li>
                  </ol>
                </div>
              </div>
            ) : (
              ''
            )}
            <div className='text-end'>
              <Link className='text-base' href='#'>
                Forgot Password ?
              </Link>
            </div>
          </div>
          <div className='mt-4'>
            <button
              disabled={isLoading ? true : false}
              className='header-btn w-100 border-0'
            >
              {isLoading ? 'Loading...' : 'Login'}
            </button>
          </div>
        </form>
      </AccountLayout>
    </>
  );
};

export default LoginPage;
