/* eslint-disable no-unused-vars */
// Dashboard.js
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Container, Row, Col } from "react-bootstrap";
import { setTasks } from "../../slices/taskSlice";
import { fetchTasks } from "../../api/taskApi";
import TaskPage from "../taskDashboard/TaskDashboard";
import styles from "./DashboardHome.module.css";


const Dashboard = () => {

    const [showCreateTask, setShowCreateTask] = useState(false);
    const token = useSelector((state) => state.auth.token);
    const user = useSelector((state) => state.auth.user);
    const dispatch = useDispatch();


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

        if (token || user) {
            loadTasks();
        }
    }, [dispatch, token, user]);


    return (
        <Container fluid className={styles.dashboardContent}>
            <Row>
                <Col>
                    <TaskPage
                        showCreateTask={showCreateTask}
                        setShowCreateTask={setShowCreateTask}
                        userId={user?._id}
                    />
                </Col>
            </Row>
        </Container>
    );
};

export default Dashboard;
