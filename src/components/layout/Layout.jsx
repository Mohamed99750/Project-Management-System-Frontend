/* eslint-disable no-unused-vars */
import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../sidebar/Sidebar";
import DashboardNavbar from "../dashNav/DashNav";
import styles from "./Layout.module.css";

const Layout = () => {
    return (
        <div className={styles.layoutContainer}>
            <Sidebar />
            <div className={styles.mainContent}>
                <DashboardNavbar />
                <div className={styles.outletContainer}>
                    <Outlet />
                </div>
            </div>
        </div>
    );
};

export default Layout;
