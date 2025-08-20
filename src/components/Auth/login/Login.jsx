/* eslint-disable no-unused-vars */
// LoginForm.js
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { Button, Form, Alert, Spinner } from 'react-bootstrap';
import { loginUser } from '../../../slices/authSlice';
import { useNavigate, Link } from 'react-router-dom';
import styles from './Login.module.css';

const LoginForm = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { status, error, user } = useSelector((state) => state.auth);

    const validationSchema = Yup.object({
        email: Yup.string().email('Invalid email address').required('Email is required'),
        password: Yup.string().required('Password is required'),
    });

    const handleSubmit = (values) => {
        dispatch(loginUser(values)).then((action) => {
            if (action.meta.requestStatus === 'fulfilled') {
                console.log("User details after login:", action.payload.user); 
                localStorage.setItem('isAuthenticated', 'true'); 
                navigate('/dashboard'); 
            } else {
                console.error("Login failed:", action.payload || "Unknown error");
            }
        });
    };
    

    return (
        <div className={styles.container}>
            <Formik
                initialValues={{ email: '', password: '' }}
                validationSchema={validationSchema}
                onSubmit={handleSubmit}
            >
                {({ handleSubmit, handleChange, values, touched, errors }) => (
                    <Form onSubmit={handleSubmit} className={styles.form}>
                        <h2 className={styles.formTitle}>Log In</h2>
                        {error && <Alert variant="danger">{error}</Alert>}

                        <Form.Group controlId="email" className={styles.formGroup}>
                            <Form.Label>Email</Form.Label>
                            <Form.Control
                                type="email"
                                name="email"
                                value={values.email}
                                onChange={handleChange}
                                isInvalid={touched.email && errors.email}
                                className={styles.input}
                            />
                            <Form.Control.Feedback type="invalid" className={styles.error}>{errors.email}</Form.Control.Feedback>
                        </Form.Group>

                        <Form.Group controlId="password" className={styles.formGroup}>
                            <Form.Label>Password</Form.Label>
                            <Form.Control
                                type="password"
                                name="password"
                                value={values.password}
                                onChange={handleChange}
                                isInvalid={touched.password && errors.password}
                                className={styles.input}
                            />
                            <Form.Control.Feedback type="invalid" className={styles.error}>{errors.password}</Form.Control.Feedback>
                        </Form.Group>

                        <Button type="submit" disabled={status === 'loading'} className={styles.submitButton}>
                            {status === 'loading' ? <Spinner animation="border" size="sm" /> : 'Log In'}
                        </Button>

                        <div className={styles.switchAuth}>
    Don&lsquo;t have an account? <Link to="/register">Register here</Link>
</div>
                    </Form>
                )}
            </Formik>
        </div>
    );
};

export default LoginForm;
