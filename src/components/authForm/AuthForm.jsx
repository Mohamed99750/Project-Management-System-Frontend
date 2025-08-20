/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { registerUser, loginUser } from '../../slices/authSlice';  
import { Button, Form, Alert, Spinner } from 'react-bootstrap'; 
import { Formik } from 'formik'; 
import * as Yup from 'yup'; 
import { Link, useNavigate } from 'react-router-dom'; 
import styles from './AuthForm.module.css';

// eslint-disable-next-line no-unused-vars
const AuthForm = ({ isLogin, toggleLogin }) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { user, status, error } = useSelector((state) => state.auth);

    const validationSchema = Yup.object({
        username: isLogin ? Yup.string() : Yup.string().required('Username is required'),
        email: Yup.string().email('Invalid email address').required('Email is required'),
        password: Yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
    });

    const handleSubmit = (values) => {
        if (isLogin) {
        
            dispatch(loginUser({ email: values.email, password: values.password }));
        } else {
        
            dispatch(registerUser(values)); 
        }
    };

    
    useEffect(() => {
        if (user) {
            if (isLogin) {
            
                navigate('/dashboard');
            } else {
                
                navigate('/login');
            }
        }
    }, [user, navigate, isLogin]);

    return (
        <div className="container">
            <div className={styles.form}>
                <Formik
                    initialValues={{ email: '', password: '', username: '' }}
                    validationSchema={validationSchema}
                    onSubmit={handleSubmit}
                >
                    {({ handleSubmit, handleChange, values, touched, errors, isSubmitting }) => (
                        <Form onSubmit={handleSubmit}>
                            <h2 className={styles.formTitle}>{isLogin ? 'Login' : 'Register'}</h2>

                            {error && <Alert variant="danger">{error}</Alert>}
                            
                            {!isLogin && (
                                <Form.Group controlId="username" className={styles.formGroup}>
                                    <Form.Label>Username</Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="username"
                                        className={`${styles.input} ${touched.username && errors.username ? 'is-invalid' : ''}`}
                                        placeholder="Enter username"
                                        value={values.username}
                                        onChange={handleChange}
                                    />
                                    {touched.username && errors.username && <div className={styles.error}>{errors.username}</div>}
                                </Form.Group>
                            )}

                            <Form.Group controlId="email" className={styles.formGroup}>
                                <Form.Label>Email address</Form.Label>
                                <Form.Control
                                    type="email"
                                    name="email"
                                    className={`${styles.input} ${touched.email && errors.email ? 'is-invalid' : ''}`}
                                    placeholder="Enter email"
                                    value={values.email}
                                    onChange={handleChange}
                                />
                                {touched.email && errors.email && <div className={styles.error}>{errors.email}</div>}
                            </Form.Group>

                            <Form.Group controlId="password" className={styles.formGroup}>
                                <Form.Label>Password</Form.Label>
                                <Form.Control
                                    type="password"
                                    name="password"
                                    className={`${styles.input} ${touched.password && errors.password ? 'is-invalid' : ''}`}
                                    placeholder="Enter password"
                                    value={values.password}
                                    onChange={handleChange}
                                />
                                {touched.password && errors.password && <div className={styles.error}>{errors.password}</div>}
                            </Form.Group>

                            <Button
                                variant="primary"
                                type="submit"
                                className={styles.submitButton}
                                disabled={isSubmitting || status === 'loading'}
                            >
                                {status === 'loading' ? <Spinner animation="border" size="sm" /> : isLogin ? 'Login' : 'Register'}
                            </Button>

                            <div className="mt-3">
                                {isLogin ? (
                                    <p>
                                        Don&lsquo;t have an account?{' '}
                                        <Link to="/register" className={styles.link}>
                                            Register here
                                        </Link>
                                    </p>
                                ) : (
                                    <p>
                                        Already have an account?{' '}
                                        <Link to="/login" className={styles.link}>
                                            Login here
                                        </Link>
                                    </p>
                                )}
                            </div>
                        </Form>
                    )}
                </Formik>
            </div>
        </div>
    );
};

export default AuthForm;
