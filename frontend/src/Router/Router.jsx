import React from "react";
import { createBrowserRouter } from "react-router-dom";
import Home from "../Pages/Home";
import LayOut from "../MainLayOut/LayOut";
import Dashboard from "../Pages/Dashboard/Dashboard";
import EditTransaction from "../Pages/Dashboard/EditTransaction";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: LayOut,
    children: [
      {
        index: true,
        Component: Home,
      },
    ],
  },
  {
    path: "/dashboard",
    Component: Dashboard,
  },
  {
    path: "/edit/:id",
    Component: EditTransaction,
  },
]);
