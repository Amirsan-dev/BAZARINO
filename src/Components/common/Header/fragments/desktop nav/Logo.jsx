import { Link } from "react-router";

const Logo = () => {
  return (
    <Link
      to="/"
      id="logoHome"
      aria-label="بازارینو، صفحه اصلی"
      className="flex shrink-0 items-center gap-2.5"
    >
      <span className="flex items-center justify-center h-[46px] w-[46px]  rounded-[13px] bg-gradient-to-br from-primary to-navy text-[23px] font-black text-white">
        ب
      </span>
      <span>
        <span className="block text-[25px] font-black leading-[1.15] text-navy dark:text-text-dark max-sm:text-[22px]">
          بازار<span className="text-orange">ینو</span>
        </span>
        <span className="block text-[11.5px] leading-[1.3] text-text-secondary dark:text-text-secondary-dark max-sm:hidden">
          همه‌چیز، یک‌جا
        </span>
      </span>
    </Link>
  );
};

export default Logo;
