import { IoIosBasket } from "react-icons/io";

const Basket = () => {
  return (
    <button
      id="cartBtn"
      className="relative inline-flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-[13px] border-[1.5px] border-border bg-surface transition hover:border-primary hover:text-primary-dark dark:border-border-dark dark:bg-surface-dark dark:hover:text-primary-text-dark max-sm:h-11 max-sm:w-11"
    >
      <IoIosBasket />

      <span
        id="cartCount"
        className="absolute -top-[7px] start-[-7px] flex items-center justify-center h-[23px] min-w-[23px]  rounded-full border-2 border-surface bg-orange px-1.5 text-[12.5px] font-black text-white dark:border-surface-dark"
      >
        ۰
      </span>
    </button>
  );
};

export default Basket;
