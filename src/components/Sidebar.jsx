/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import logo from '../assets/img/logo.png';
import { ClearIcon } from './Icons';

import { useRouter } from 'next/router';
const Sidebar = ({ setOpen }) => {
  const router = useRouter();
  return (
    <div className='sidebar-inner'>
      <div className='logo-area d-flex align-items-center justify-content-between'>
        <Link href='/admin/dashboard'>
          <img src={logo.src} alt='' />
        </Link>
        <div
          className='clear-icon d-lg-none'
          style={{ width: '22px' }}
          onClick={() => setOpen(false)}
        >
          <ClearIcon color='var(--danger)' />
        </div>
      </div>
      <ul className='sidebar-menu'>
        <li>
          <Link
            href='/admin/dashboard'
            className={router.pathname === '/admin/dashboard' ? 'active' : ''}
          >
            Dashboard
          </Link>
        </li>
        <li>
          <Link
            href='/admin/offers'
            className={router.pathname === '/admin/offers' ? 'active' : ''}
          >
            Offers
          </Link>
        </li>
        {/* <li>
					<Link
						href="/admin/bag-number"
						className={
							router.pathname === "/admin/bag-number" ? "active" : ""
						}
					>
						Bag Numbers
					</Link>
				</li> */}
        <li>
          <Link
            href='/admin/puzzles'
            className={router.pathname === '/admin/puzzles' ? 'active' : ''}
          >
            Puzzles
          </Link>
        </li>
        <li>
          <Link
            href='/admin/users'
            className={router.pathname === '/admin/users' ? 'active' : ''}
          >
            Users
          </Link>
        </li>
        <li>
          <Link
            href='/admin/faqs'
            className={router.pathname === '/admin/faqs' ? 'active' : ''}
          >
            FAQs
          </Link>
        </li>
        <li>
          <Link
            href='/admin/coupons'
            className={router.pathname === '/admin/coupons' ? 'active' : ''}
          >
            Coupons
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
