/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Button, Form, Card, Container, Row, Col, Alert, Image } from "react-bootstrap";
import { fetchSingleUser, updateUser } from "../../slices/userSlice";
import { FaEdit, FaSave, FaTimes } from "react-icons/fa";
import styles from "./UserProfile.module.css"; // استيراد ملف التنسيقات

const ProfilePage = () => {
  const dispatch = useDispatch();
  const token = useSelector((state) => state.auth.token);
  const user = useSelector((state) => state.auth.user);
  const userId = user?._id;

  const [formData, setFormData] = useState({ username: "", email: "" });
  const [password, setPassword] = useState("");
  const [avatar, setAvatar] = useState("https://images.pexels.com/lib/avatars/purple.png?w=130&h=130&fit=crop&dpr=1");
  const [editMode, setEditMode] = useState(false);
  const [alert, setAlert] = useState({ type: "", message: "" });

  useEffect(() => {
    if (token && userId) {
      dispatch(fetchSingleUser({ token, userId })).catch(() =>
        setAlert({ type: "danger", message: "Failed to load user data." })
      );
    } else {
      setAlert({ type: "danger", message: "Missing authentication token or user ID." });
    }
  }, [dispatch, token, userId]);

  useEffect(() => {
    if (user) {
      setFormData({ username: user.username, email: user.email });
    }
  }, [user]);

  const handleEditToggle = () => setEditMode(!editMode);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAvatarChange = () => {
    const newAvatar = prompt("Enter new avatar URL:");
    if (newAvatar) setAvatar(newAvatar);
  };

  const handleUpdate = async () => {
    try {
      await dispatch(updateUser({ token, userId, userData: { ...formData, password } })).unwrap();
      setAlert({ type: "success", message: "Profile updated successfully!" });
      setEditMode(false);
    } catch (error) {
      setAlert({ type: "danger", message: error || "Failed to update profile. Please try again." });
    }
  };

  if (!token) {
    return <Alert variant="danger">Authentication token is missing. Please log in.</Alert>;
  }

  if (!user || !userId) {
    return <Alert variant="danger">User data is unavailable. Please log in again.</Alert>;
  }

  return (
    <Container className={styles.profileContainer}>
      <Row className="justify-content-center">
        <Col lg={10}>
          <Card className={styles.profileCard}>
            <Card.Header className={styles.cardHeader}>
              <h2>Welcome, {user.username}</h2>
            </Card.Header>
            <Card.Body>
              {alert.message && <Alert variant={alert.type}>{alert.message}</Alert>}
              <Row>
                <Col md={4} className="text-center">
                  <Image
                    src={avatar}
                    roundedCircle
                    className={styles.avatar}
                    alt="User Avatar"
                    onClick={handleAvatarChange}
                    style={{ cursor: "pointer" }}
                  />
                  <p className={styles.registrationDate}>
                    Member since: {new Date(user.createdAt).toLocaleDateString()}
                  </p>
                </Col>
                <Col md={8}>
                  <Form>
                    <Form.Group controlId="username" className={styles.formGroup}>
                      <Form.Label className={styles.label} >Username</Form.Label>
                      <Form.Control
                        type="text"
                        name="username"
                        className={styles.input}
                        value={formData.username}
                        onChange={handleInputChange}
                        disabled={!editMode}
                      />
                    </Form.Group>

                    <Form.Group controlId="email" className={styles.formGroup}>
                      <Form.Label className={styles.label}>Email</Form.Label>
                      <Form.Control
                        type="email"
                        name="email"
                        className={styles.input}
                        value={formData.email}
                        onChange={handleInputChange}
                        disabled={!editMode}
                      />
                    </Form.Group>

                    {editMode && (
                      <Form.Group controlId="password" className={styles.formGroup}>
                        <Form.Label className={styles.label}>New Password</Form.Label>
                        <Form.Control
                          type="password"
                          name="password"
                          className={styles.input}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                        />
                      </Form.Group>
                    )}

                    <div className={styles.buttonGroup}>
                      <Button
                      
                        onClick={editMode ? handleUpdate : handleEditToggle}
                        className={styles.submitButton}
                      >
                        {editMode ? <FaSave /> : <FaEdit />}{" "}
                        {editMode ? "Save Changes" : "Edit Profile"}
                      </Button>
                      {editMode && (
                        <Button variant="secondary" onClick={() => setEditMode(false)} className={styles.cancelButton}>
                          <FaTimes /> Cancel
                        </Button>
                      )}
                    </div>
                  </Form>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default ProfilePage;
