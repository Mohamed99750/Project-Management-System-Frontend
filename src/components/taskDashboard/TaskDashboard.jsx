/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from "react";
import {
    Button,
    Modal,
    Form,
    Card,
    Container,
    Row,
    Col,
} from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import {
    setTasks,
    addTask,
    updateTask as updateTaskAction,
    deleteTask as deleteTaskAction,
} from "../../slices/taskSlice";
import {
    fetchTasks,
    createTask,
    updateTask,
    deleteTaskFromApi,
} from "../../api/taskApi";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import styles from "./task.module.css";

const TaskPage = ({ showCreateTask, setShowCreateTask }) => {
    const [showModal, setShowModal] = useState(false);
    const [task, setTask] = useState({
        title: "",
        description: "",
        status: "to-do",
    });
    const [editMode, setEditMode] = useState(false);
    const tasks = useSelector((state) => state.tasks.tasks);
    const dispatch = useDispatch();

    const token = localStorage.getItem("authToken");

    useEffect(() => {
        const loadTasks = async () => {
            if (!token) {
                toast.error("Token is undefined. Please log in again.");
                return;
            }
            try {
                const tasksData = await fetchTasks(token);
                dispatch(setTasks(tasksData));
            } catch (error) {
                toast.error("Error fetching tasks: " + error.message);
            }
        };

        if (token) {
            loadTasks();
        }
    }, [dispatch, token]);

    useEffect(() => {
        if (showCreateTask) {
            handleShowModal();
            setShowCreateTask(false);  // Close the modal after opening it
        }
    }, [showCreateTask, setShowCreateTask]);

    const handleShowModal = (taskToEdit) => {
        setEditMode(!!taskToEdit);
        setTask(taskToEdit || { title: "", description: "", status: "to-do" });
        setShowModal(true);
    };

    const handleCloseModal = () => {
        setShowModal(false);
        setTask({ title: "", description: "", status: "to-do" });
    };

    const handleSaveTask = async () => {
        try {
            if (editMode) {
                const updatedTask = await updateTask(task, token);
                dispatch(updateTaskAction(updatedTask));
                toast.info("Task updated successfully!");
            } else {
                const newTask = await createTask(task, token);
                dispatch(addTask(newTask));
                toast.info("Task created successfully!");
            }
            handleCloseModal();
        } catch (error) {
            toast.error("Error saving task: " + error.message);
        }
    };

    const handleDeleteTask = async (taskId) => {
        try {
            await deleteTaskFromApi(taskId, token);
            dispatch(deleteTaskAction(taskId));
            toast.info("Task deleted successfully!");
        } catch (error) {
            toast.error("Error deleting task: " + error.message);
        }
    };

    const renderTaskCard = (task, index) => (
        <Card key={task._id} className={`${styles.taskCard}`}>
            <Card.Body>
                <Card.Title>{task.title}</Card.Title>
                <Card.Text>{task.description}</Card.Text>
                <button
                    className={styles.editButton}
                    onClick={() => handleShowModal(task)}
                >
                    Edit
                </button>
                <button
                    className={styles.deleteButton}
                    onClick={() => handleDeleteTask(task._id)}
                >
                    Delete
                </button>
            </Card.Body>
        </Card>
    );

    const renderTaskColumn = (status, title) => (
        <Col className={styles.taskColumn}>
            <h4 className={styles.columnTitle}>{title}</h4>
            {tasks
                .filter((task) => task.status === status)
                .map((task, index) => renderTaskCard(task, index))}
        </Col>
    );

    return (
        <Container className={styles.taskPageContainer}>
            <ToastContainer position="top-right" autoClose={3000} />
            <Row className={styles.taskColumns}>
                {renderTaskColumn("to-do", "To Do")}
                {renderTaskColumn("in-progress", "In Progress")}
                {renderTaskColumn("done", "Done")}
            </Row>
            <Modal
                show={showModal}
                onHide={handleCloseModal}
                centered
                dialogClassName={styles.modalCustom}
            >
                <Modal.Header closeButton className={styles.modalHeaderCustom}>
                    <Modal.Title className={styles.modalTitleCustom}>
                        {editMode ? "Edit Task" : "Create Task"}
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
        </Container>
    );
};

export default TaskPage;
