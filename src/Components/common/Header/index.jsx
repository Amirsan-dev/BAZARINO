import React, { useState, useRef } from "react";
import Logo from "./fragments/desktop nav/Logo";
import DesktopNav from "./fragments/desktop nav/desktopNav";
import CategoriesMegaMenu from "./fragments/desktop nav/CategoriesMegaMenu";
import SearchMenu from "./fragments/desktop nav/SearchMenu";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const closeTimer = useRef(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const changeSearchMenu = () => setIsSearchOpen((prev) => !prev);

  const ChangeMegaMenu = (value) => {
    clearTimeout(closeTimer.current);
    if (value) {
      setIsOpen(value);
    } else {
      closeTimer.current = setTimeout(() => {
        setIsOpen(value);
      }, 150);
    }
  };
  return (
    <header className="sticky top-0 z-[60] border-b border-border bg-surface text-text-primary shadow-[0_2px_14px_rgba(10,37,64,.05)] dark:border-border-dark dark:bg-surface-dark dark:text-text-dark">
      <div className="mx-auto max-w-[1280px] px-5 max-sm:px-3.5">
        <div className="flex items-center gap-[18px] py-3 max-lg:flex-wrap max-lg:gap-x-2.5 max-lg:gap-y-2 max-lg:pb-1.5 max-lg:pt-2.5">
          <Logo />
          <DesktopNav
            ChangeMegaMenu={ChangeMegaMenu}
            isOpen={isOpen}
            changeSearchMenu={changeSearchMenu}
          />
        </div>

        <CategoriesMegaMenu ChangeMegaMenu={ChangeMegaMenu} isOpen={isOpen} />
      </div>
      <SearchMenu
        isSearchOpen={isSearchOpen}
        changeSearchMenu={changeSearchMenu}
      />
    </header>
  );
};

export default Header;
