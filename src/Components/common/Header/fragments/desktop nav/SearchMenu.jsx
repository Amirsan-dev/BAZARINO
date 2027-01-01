import React from "react";
import { IoIosSearch } from "react-icons/io";
import { IoMdClose } from "react-icons/io";

const SearchMenu = ({ isSearchOpen, changeSearchMenu }) => {
  return (
    <div
      id="searchPanel"
      className={`absolute inset-x-0 top-full z-[65]  border-b border-border bg-surface shadow-[0_18px_44px_rgba(10,37,64,.16)] dark:border-border-dark dark:bg-surface-dark dark:shadow-[0_18px_44px_rgba(0,0,0,.5)] ${isSearchOpen ? "visible opacity-100 panel-in" : "invisible opacity-0 panel-out"}`}
    >
      <div className="mx-auto max-w-[780px] px-5 pb-3.5 pt-[18px] max-lg:p-3.5">
        <div className="flex items-center gap-2.5">
          <form
            id="searchForm"
            autocomplete="off"
            className="flex flex-1 items-center gap-2 rounded-[14px] border-2 border-transparent bg-surface-secondary p-[4px_8px_4px_6px] transition focus-within:border-primary focus-within:bg-surface dark:bg-surface-secondary-dark dark:focus-within:bg-surface-dark"
          >
            <IoIosSearch className="text-2xl" />

            <input
              id="searchInput"
              type="search"
              placeholder="جست‌وجو در بازارینو؛ مثلاً هدفون، کفش، عطر…"
              className="min-h-[50px] w-full flex-1 bg-transparent text-base outline-none placeholder:text-muted dark:placeholder:text-text-secondary-dark"
            />
            <button
              type="submit"
              className="cursor-pointer min-h-[50px] rounded-[10px] bg-primary px-6  text-white transition hover:bg-primary-dark max-lg:px-4"
            >
              جست‌وجو
            </button>
          </form>
          <button
            onClick={changeSearchMenu}
            id="closeSearch"
            className="flex h-[50px] w-[50px] shrink-0 items-center cursor-pointer hover:text-error hover:border-error transition
            justify-center rounded-[11px] border border-border bg-surface dark:border-border-dark dark:bg-surface-dark"
          >
            <IoMdClose className="text-3xl" />
          </button>
        </div>
        <div id="suggest" className="mt-1.5 max-h-[56vh] overflow-auto"></div>
      </div>
    </div>
  );
};

export default SearchMenu;
