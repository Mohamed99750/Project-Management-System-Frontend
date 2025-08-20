/* eslint-disable no-undef */
/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */

// Navbar.js
import React, { useEffect, useState } from "react";
import { Navbar, Container } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import styles from "./DashNav.module.css";
import { fetchTasks } from "../../api/taskApi";
import { logoutUser } from "../../slices/authSlice";
import { useNavigate } from "react-router-dom";
import { setTasks } from "../../slices/taskSlice"; 

const DashboardNavbar = () => {
    const [showCreateTask, setShowCreateTask] = useState(false);
    const token = useSelector((state) => state.auth.token);
    const user = useSelector((state) => state.auth.user);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        const loadTasks = async () => {
            if (!token) {
                console.error("User token is missing. Please log in again.");
                return;
            }
            try {
                const tasksData = await fetchTasks(token);
                dispatch(setTasks(tasksData));
            } catch (error) {
                console.error("Error fetching tasks:", error.message);
            }
        };

        if (token) {
            loadTasks();
        }
    }, [dispatch, token]);

    const handleLogout = () => {
        dispatch(logoutUser());
        navigate("/login");
    };

    return (
        <Navbar bg="dark" variant="dark" expand="lg" className={styles.navbarCustom}>
            <Container>
                <Navbar.Brand href="#" className={styles.navbarBrand}>
                    Dashboard
                </Navbar.Brand>
                {/* <Navbar.Text className={styles.text}>{user?.username}</Navbar.Text> */}
                <button className={styles.logoutButton} onClick={handleLogout}>
                    Log Out
                </button>
            </Container>
        </Navbar>
    );
};

export default DashboardNavbar;
