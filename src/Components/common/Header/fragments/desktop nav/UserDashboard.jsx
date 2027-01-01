import { FaRegUser } from "react-icons/fa";
import { FiBox } from "react-icons/fi";
import { MdOutlineSpaceDashboard } from "react-icons/md";
import { IoMdExit } from "react-icons/io";
import { Link } from "react-router";

const UserDashboard = () => {
  return (
    <div
      id="userMenu"
      className="absolute end-0 top-[calc(100%+10px)] z-[72]  w-[216px] rounded-2xl border border-border bg-surface p-2 shadow-[0_18px_44px_rgba(10,37,64,.16)] dark:border-border-dark dark:bg-surface-dark dark:shadow-[0_18px_44px_rgba(0,0,0,.5)]"
    >
      <div className="mb-1.5 border-b border-border px-3 py-2.5 dark:border-border-dark">
        <b className="block text-[14.5px] leading-[1.6]">نام کاربری شما </b>
        <span className="text-xs text-text-secondary dark:text-text-secondary-dark">
          نقش شما
        </span>
      </div>
      <Link
        id="umProfile"
        className="flex min-h-[46px] w-full items-center gap-2.5 rounded-[11px] px-3 py-[11px] text-right text-[14.5px] font-semibold hover:bg-primary-soft hover:text-primary-dark dark:hover:bg-primary-soft-dark dark:hover:text-primary-text-dark"
      >
        <FaRegUser />
        پروفایل من
      </Link>
      <Link
        id="umOrders"
        className="flex min-h-[46px] w-full items-center gap-2.5 rounded-[11px] px-3 py-[11px] text-right text-[14.5px] font-semibold hover:bg-primary-soft hover:text-primary-dark dark:hover:bg-primary-soft-dark dark:hover:text-primary-text-dark"
      >
        <FiBox />
        سفارش‌های من
      </Link>
      <Link
        id="umAdmin"
        className="flex min-h-[46px] w-full items-center gap-2.5 rounded-[11px] px-3 py-[11px] text-right text-[14.5px] font-semibold hover:bg-primary-soft hover:text-primary-dark dark:hover:bg-primary-soft-dark dark:hover:text-primary-text-dark"
      >
        <MdOutlineSpaceDashboard />
        پنل مدیریت
      </Link>
      <Link
        id="umLogout"
        className="flex min-h-[46px] w-full items-center gap-2.5 rounded-[11px] px-3 py-[11px] text-right text-[14.5px] font-semibold text-error hover:bg-error/10 dark:hover:bg-error/15"
      >
        <IoMdExit />
        خروج
      </Link>
    </div>
  );
};

export default UserDashboard;
