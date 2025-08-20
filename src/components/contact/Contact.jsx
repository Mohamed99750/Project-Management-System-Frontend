/* eslint-disable no-unused-vars */
import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import styles from './Contact.module.css';

const Contact = () => {
    const initialValues = {
        name: '',
        email: '',
        message: '',
    };

    const validationSchema = Yup.object({
        name: Yup.string().required('Name is required'),
        email: Yup.string().email('Invalid email address').required('Email is required'),
        message: Yup.string().required('Message is required'),
    });

    const onSubmit = (values, { resetForm }) => {
        alert('Your message has been sent successfully!');
        resetForm();
    };

    return (
        <div className={styles.contactSection}>
            <h2 className={styles.title}>Contact Us</h2>
            <p className={styles.subtitle}>Leave us a message and we’ll get back to you as soon as possible!</p>
            <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={onSubmit}>
                <Form className={styles.form}>
                    <div className={styles.formGroup}>
                        <Field
                            type="text"
                            name="name"
                            placeholder="Name"
                            className={`${styles.input} ${styles.animateField}`}
                        />
                        <ErrorMessage name="name" component="div" className={styles.error} />
                    </div>
                    <div className={styles.formGroup}>
                        <Field
                            type="email"
                            name="email"
                            placeholder="Email"
                            className={`${styles.input} ${styles.animateField}`}
                        />
                        <ErrorMessage name="email" component="div" className={styles.error} />
                    </div>
                    <div className={styles.formGroup}>
                        <Field
                            as="textarea"
                            name="message"
                            placeholder="Message"
                            className={`${styles.textarea} ${styles.animateField}`}
                        />
                        <ErrorMessage name="message" component="div" className={styles.error} />
                    </div>
                    <button type="submit" className={styles.submitButton}>Send</button>
                </Form>
            </Formik>
        </div>
    );
};

export default Contact;
