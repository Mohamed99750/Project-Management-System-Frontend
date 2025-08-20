/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { Nav } from "react-bootstrap";
import { Button, Modal, Form } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FaHome, FaTasks, FaUser, FaBars, FaTimes, FaChartPie } from "react-icons/fa";
import { addTask } from "../../slices/taskSlice"; 
import { createTask } from "../../api/taskApi";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import styles from "./Sidebar.module.css";

const Sidebar = () => {
    const [showSidebar, setShowSidebar] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [task, setTask] = useState({
        title: "",
        description: "",
        status: "to-do",
    });
    const dispatch = useDispatch();
    const token = localStorage.getItem("authToken");
    const user = useSelector((state) => state.auth.user);

    // Ensure that the sidebar only shows when the user is logged in
    if (!token) {
        return null; // Return null or an alternative message if the user is not logged in
    }

    const handleShowModal = () => setShowModal(true);
    const handleCloseModal = () => {
        setShowModal(false);
        setTask({ title: "", description: "", status: "to-do" });
    };

    const handleSaveTask = async () => {
        try {
            if (!token) {
                toast.error("Token is undefined. Please log in again.");
                return;
            }
            const newTask = await createTask(task, token);
            dispatch(addTask(newTask));
            toast.info("Task created successfully!");
            handleCloseModal();
        } catch (error) {
            toast.error("Error saving task: " + error.message);
        }
    };

    return (
        <div className={`${styles.sidebar} ${showSidebar ? styles.expanded : ""}`}>
            <Button
                variant="outline-light"
                className={styles.toggleSidebarButton}
                onClick={() => setShowSidebar(!showSidebar)}
            >
                {showSidebar ? <FaTimes /> : <FaBars />}
            </Button>
            <Nav defaultActiveKey="/" className="flex-column mt-4">
                <Nav.Link as={Link} to="/dashboard" className={styles.navLink}>
                    <FaHome className={styles.navLinkIcon} />
                    <span className={styles.navLinkText}>Dashboard</span>
                </Nav.Link>
                <Nav.Link onClick={handleShowModal} className={styles.navLink}>
                    <FaTasks className={styles.navLinkIcon} />
                    <span className={styles.navLinkText}>Create Task</span>
                </Nav.Link>
                <Nav.Link as={Link} to={`/dashboard/profile/${user?._id}`} className={styles.navLink}>
                    <FaUser className={styles.navLinkIcon} />
                    <span className={styles.navLinkText}>Profile</span>
                </Nav.Link>
                <Nav.Link as={Link} to="/dashboard/taskstatistics" className={styles.navLink}>
                    <FaChartPie className={styles.navLinkIcon} />
                    <span className={styles.navLinkText}>Task Statistics</span>
                </Nav.Link>
            </Nav>

            <Modal
                show={showModal}
                onHide={handleCloseModal}
                centered
                dialogClassName={styles.modalCustom}
            >
                <Modal.Header closeButton className={styles.modalHeaderCustom}>
                    <Modal.Title className={styles.modalTitleCustom}>
                        Create Task
                    </Modal.Title>
                </Modal.Header>
                <Modal.Body className={styles.modalBodyCustom}>
                    <Form>
                        <Form.Group
                            controlId="taskTitle"
                            className={styles.formGroupCustom}
                        >
                            <Form.Label className={styles.formLabelCustom}>
                                Title
                            </Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="Enter task title"
                                value={task.title}
                                onChange={(e) =>
                                    setTask({ ...task, title: e.target.value })
                                }
                                className={styles.formControlCustom}
                            />
                        </Form.Group>

                        <Form.Group
                            controlId="taskDescription"
                            className={styles.formGroupCustom}
                        >
                            <Form.Label className={styles.formLabelCustom}>
                                Description
                            </Form.Label>
                            <Form.Control
                                as="textarea"
                                rows={3}
                                placeholder="Enter task description"
                                value={task.description}
                                onChange={(e) =>
                                    setTask({ ...task, description: e.target.value })
                                }
                                className={styles.formControlCustom}
                            />
                        </Form.Group>

                        <Form.Group
                            controlId="taskStatus"
                            className={styles.formGroupCustom}
                        >
                            <Form.Label className={styles.formLabelCustom}>
                                Status
                            </Form.Label>
                            <Form.Control
                                as="select"
                                value={task.status}
                                onChange={(e) =>
                                    setTask({ ...task, status: e.target.value })
                                }
                                className={styles.selectCustom}
                            >
                                <option value="to-do">To Do</option>
                                <option value="in-progress">In Progress</option>
                                <option value="done">Done</option>
                            </Form.Control>
                        </Form.Group>
                    </Form>
                </Modal.Body>
                <Modal.Footer className={styles.modalFooterCustom}>
                    <Button className={styles.btnCustom} onClick={handleCloseModal}>
                        Close
                    </Button>
                    <Button className={styles.btnCustom} onClick={handleSaveTask}>
                        Save Task
                    </Button>
                </Modal.Footer>
            </Modal>
        </div>
    );
};

export default Sidebar;
