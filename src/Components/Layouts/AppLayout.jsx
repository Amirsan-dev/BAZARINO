import React from "react";
import { Outlet } from "react-router";
import Header from "../common/Header/index";
const AppLayout = () => {
  return (
    <>
      <Header />
      <Outlet />
    </>
  );
};

export default AppLayout;
