import React from "react";
import { Link } from "react-router";
import { IoIosArrowDown } from "react-icons/io";

const Links = ({ ChangeMegaMenu, isOpen }) => {
  return (
    <>
      <Link id="navHome" className="desk-menu desk-menu-active" to="/">
        خانه
      </Link>
      <Link id="navProducts" className="desk-menu " to="/products">
        محصولات
      </Link>
      <button
        id="catMenuBtn"
        className={`desk-menu group transition hover:text-blue-600 flex items-center justify-center gap-2 ${isOpen && "desk-menu-active"}`}
        to="categories"
        onMouseEnter={() => ChangeMegaMenu(true)}
        onMouseLeave={() => ChangeMegaMenu(false)}
      >
        دسته‌بندی‌ها
        <IoIosArrowDown className={` transition ${isOpen && "rotate-180"}`} />
      </button>
      <Link id="navContact" className="desk-menu " to="contact-us">
        ارتباط با ما
      </Link>
    </>
  );
};

export default Links;
