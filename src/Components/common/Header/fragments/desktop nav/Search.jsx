import React from "react";
import { IoIosSearch } from "react-icons/io";

const Search = ({ changeSearchMenu }) => {
  return (
    <button
      onClick={changeSearchMenu}
      id="searchToggle"
      className="relative cursor-pointer inline-flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-[13px] border-[1.5px] border-border bg-surface font-bold transition hover:border-primary hover:text-primary-dark  dark:border-border-dark dark:bg-surface-dark dark:hover:text-primary-text-dark max-sm:h-11 max-sm:w-11"
    >
      <IoIosSearch />
    </button>
  );
};

export default Search;
