/* eslint-disable no-unused-vars */
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { Button, Form, Alert, Spinner } from 'react-bootstrap';
import { registerUser, resetStatus } from '../../../slices/authSlice';
import { useNavigate, Link } from 'react-router-dom';
import styles from './Register.module.css';

const RegisterForm = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { status, error } = useSelector((state) => state.auth);

    useEffect(() => {
        console.log('Status:', status); // Log the status for debugging
        if (status === 'succeeded') {
            dispatch(resetStatus());
            navigate('/login'); // Redirect to login after successful registration
        }
    }, [status, dispatch, navigate]);

    const validationSchema = Yup.object({
        username: Yup.string().required('Username is required'),
        email: Yup.string().email('Invalid email address').required('Email is required'),
        password: Yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
    });

    const handleSubmit = (values) => {
        dispatch(registerUser(values)); // Dispatch registration action
    };

    return (
        <div className={styles.container}>
            <Formik
                initialValues={{ email: '', password: '', username: '' }}
                validationSchema={validationSchema}
                onSubmit={handleSubmit}
            >
                {({ handleSubmit, handleChange, values, touched, errors }) => (
                    <Form onSubmit={handleSubmit} className={styles.form}>
                        <h2 className={styles.formTitle}>Register</h2>
                        {error && <Alert variant="danger">{error}</Alert>}

                        <Form.Group controlId="username" className={styles.formGroup}>
                            <Form.Label>Username</Form.Label>
                            <Form.Control
                                type="text"
                                name="username"
                                value={values.username}
                                onChange={handleChange}
                                isInvalid={touched.username && errors.username}
                                className={styles.input}
                            />
                            <Form.Control.Feedback type="invalid" className={styles.error}>
                                {errors.username}
                            </Form.Control.Feedback>
                        </Form.Group>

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
                            <Form.Control.Feedback type="invalid" className={styles.error}>
                                {errors.email}
                            </Form.Control.Feedback>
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
                            <Form.Control.Feedback type="invalid" className={styles.error}>
                                {errors.password}
                            </Form.Control.Feedback>
                        </Form.Group>

                        <Button type="submit" disabled={status === 'loading'} className={styles.submitButton}>
                            {status === 'loading' ? <Spinner animation="border" size="sm" /> : 'Register'}
                        </Button>

                        <div className={styles.switchAuth}>
                            Already have an account? <Link to="/login">Log in here</Link>
                        </div>
                    </Form>
                )}
            </Formik>
        </div>
    );
};

export default RegisterForm;
