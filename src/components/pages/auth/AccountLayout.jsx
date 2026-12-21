import Header from '@/components/Header';
import Link from 'next/link';
import { useRouter } from 'next/router';

const AccountLayout = ({ children }) => {
  const router = useRouter();
  return (
    <>
      <Header />
      <section className='login-section'>
        <div className='container'>
          <div className='login-wrapper'>
            <br />
            <h1 className='title'>Time To Explore</h1>
            <br />
            <div className='tabs-menu'>
              <Link
                href='/login'
                className={router.pathname === '/login' ? 'active' : ''}
              >
                Sign in
              </Link>
              <Link
                href='/create-account'
                className={
                  router.pathname === '/create-account' ? 'active' : ''
                }
              >
                Create Account
              </Link>
            </div>
            {children}
            <div className='mt-4 text-center fs-16'>
              Need tickets?{' '}
              <Link
                target='_blank'
                href='https://www.boozebrothersphilly.com/clues-booze'
                className='text-base'
              >
                Purchase tickets
              </Link>{' '}
            </div>
            <div className='text-center mt-auto pb-4 pt-3'>
              <Link href='#' className='text-text text-underline'>
                Having trouble signing in?
              </Link>{' '}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AccountLayout;
