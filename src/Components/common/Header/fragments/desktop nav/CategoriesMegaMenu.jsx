import React, { useState } from "react";
import { Link } from "react-router";

const CategoriesMegaMenu = ({ ChangeMegaMenu, isOpen }) => {
  const [isShow, setIsShow] = useState(true);
  return (
    isOpen && (
      <div
        onMouseEnter={() => {
          setIsShow(true);
          ChangeMegaMenu(true);
        }}
        onMouseLeave={() => {
          setIsShow(false);
          setTimeout(() => {
            ChangeMegaMenu(false);
          }, 150);
        }}
        id="catMenu"
        className={`panel-in absolute inset-x-5 top-full z-[70]  max-h-[min(74vh,660px)] overflow-auto rounded-[18px] border border-border bg-surface px-[18px] pb-[18px] pt-3.5 shadow-[0_18px_44px_rgba(10,37,64,.16)] dark:border-border-dark dark:bg-surface-dark dark:shadow-[0_18px_44px_rgba(0,0,0,.5)] max-lg:px-3 max-lg:pb-3.5 max-sm:inset-x-3.5 `}
      >
        <div className="mb-2 flex items-center justify-between gap-3 border-b border-border px-1.5 pb-3 pt-1 dark:border-border-dark">
          <p className="text-[15px] ">همه‌ی دسته‌بندی‌ها</p>
          <Link
            to="/categories"
            id="megaAll"
            className="p-2 rounded-full text-[#7db3f5] bg-[#12325c] border border-[#0f62d6]"
          >
            مشاهده‌ی همه‌ی کالاها
          </Link>
        </div>
        <div
          id="megaGrid"
          className="grid grid-cols-3 gap-x-5 gap-y-1.5 max-xl:grid-cols-2 max-lg:grid-cols-1"
        >
          نمایش انواع دسته بندی های محصولات
        </div>
      </div>
    )
  );
};

export default CategoriesMegaMenu;
