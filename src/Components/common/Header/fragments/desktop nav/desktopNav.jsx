import Links from "./Links";
import { IoIosArrowDown } from "react-icons/io";

import Basket from "./Basket";
import Login from "./Login";
import Search from "./Search";

const DesktopNav = ({ ChangeMegaMenu, isOpen, changeSearchMenu }) => {
  return (
    <nav className="flex items-center justify-between w-full gap-0.5 max-lg:order-3 max-lg:basis-full max-lg:justify-between max-lg:border-t max-lg:border-border dark:max-lg:border-border-dark max-lg:pt-1">
      <div className="flex items-center gap-7">
        <Links ChangeMegaMenu={ChangeMegaMenu} isOpen={isOpen} />
      </div>
      <div className="mr-auto flex shrink-0 items-center gap-2">
        <Search changeSearchMenu={changeSearchMenu} />
        <Basket />
        <Login />
      </div>
    </nav>
  );
};

export default DesktopNav;
