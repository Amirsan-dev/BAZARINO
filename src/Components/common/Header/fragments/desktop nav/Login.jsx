import { useState } from "react";
import { FaRegUser } from "react-icons/fa";
import UserDashboard from "./userDashboard";

import { Link } from "react-router";
const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    console.log("Clicked");
    setIsOpen((prev) => !prev);
  };
  return !isLogin ? (
    <Link
      to="/auth"
      id="loginBtn"
      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[13px] border-[1.5px] border-border bg-surface px-[18px] text-[14.5px] font-bold transition hover:border-primary hover:text-primary-dark dark:border-border-dark dark:bg-surface-dark dark:hover:text-primary-text-dark max-lg:px-3.5"
    >
      <FaRegUser />
      <span className="max-lg:hidden">ورود | ثبت‌نام</span>
      <span className="hidden max-lg:inline">ورود</span>
    </Link>
  ) : (
    <div className="relative shrink-0">
      <button
        onClick={toggleMenu}
        id="userBtn"
        className="relative cursor-pointer inline-flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-[13px] border-[1.5px] border-border bg-surface font-bold transition hover:border-primary hover:text-primary-dark  dark:border-border-dark dark:bg-surface-dark dark:hover:text-primary-text-dark max-sm:h-11 max-sm:w-11"
      >
        <FaRegUser />
      </button>
      {isOpen ? <UserDashboard /> : null}
    </div>
  );
};

export default Login;
