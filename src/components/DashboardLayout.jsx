/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useState } from "react";
import { Dropdown, DropdownMenu, DropdownToggle } from "react-bootstrap";
import logo from "../assets/img/logo.png";
import user from "../assets/img/user.png";
import useScroll from "../hooks/useScroll";
import { HamburgerIcon } from "./Icons";
import Sidebar from "./Sidebar";
import { useCookies } from "react-cookie";
import { useRouter } from "next/router";
const DashboardLayout = ({ title, children, height }) => {
  const scrollPosition = useScroll();
  const [open, setOpen] = useState(false);
  const customStyles = `body {
    padding-bottom: 0;
  }`;
  const [cookies, setCookie] = useCookies(["user"]);
  const router = useRouter();

  return (
    <>
      <main className={`layout`}>
        <aside className={`sidebar  ${open ? "active" : ""}`}>
          <style>{customStyles}</style>
          <Sidebar setOpen={setOpen} />
        </aside>
        <article className="article">
          <div
            className="breadcrumb"
            style={{
              borderTopLeftRadius: scrollPosition > 30 ? "0" : "",
              borderTopRightRadius: scrollPosition > 30 ? "0" : "",
            }}
          >
            <Link href="/dashboard" className="d-lg-none logo">
              <img src={logo.src} alt="" />
            </Link>
            <div className="d-none d-lg-flex flex-wrap align-items-center">
              {title && <h5 className="title">{title}</h5>}
            </div>
            <ul className="icon-grp">
              <li>
                <Dropdown>
                  <DropdownToggle
                    className="no-gutter border-0 bg-transparent"
                    type="button"
                  >
                    <img src={user.src} alt="" className="rounded-img" />
                  </DropdownToggle>
                  <DropdownMenu right className="dropdown-menu">
                    <button
                      onClick={() => {
                        setCookie("token", null);
                        router.push("/login");
                      }}
                      className="no-gutter px-4"
                      type="button"
                    >
                      Log out
                    </button>
                  </DropdownMenu>
                </Dropdown>
              </li>
              <li
                className="d-lg-none bar-icon ms-3"
                style={{ "--white": "var(--title)" }}
                onClick={() => setOpen(!open)}
              >
                <HamburgerIcon />
              </li>
            </ul>
          </div>
          <div className="article-inner">
            {title && <h4 className="mb-3 d-lg-none">{title}</h4>}
            {children}
          </div>
        </article>
      </main>
    </>
  );
};

export default DashboardLayout;
