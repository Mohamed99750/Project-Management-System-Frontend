/* eslint-disable no-unused-vars */
import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import {
    FaFacebookF,
    FaTwitter,
    FaInstagram,
    FaLinkedinIn,
    FaGithub,
} from "react-icons/fa";
import styles from "./Footer.module.css";

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <Container>
                <Row className="text-center">
                    <Col md={4} className={styles.footerSection}>
                        <h5 className={styles.footerHeading}>About Us</h5>
                        <p className={styles.footerText}>
                            We are passionate about delivering high-quality task
                            management solutions to make your life easier and more
                            productive.
                        </p>
                    </Col>
                    <Col md={4} className={styles.footerSection}>
                        <h5 className={styles.footerHeading}>Follow Us</h5>
                        <div className={styles.socialIcons}>
                            <a href="#" className={styles.icon}>
                                <FaFacebookF />
                            </a>
                            <a href="#" className={styles.icon}>
                                <FaTwitter />
                            </a>
                            <a href="#" className={styles.icon}>
                                <FaInstagram />
                            </a>
                            <a href="#" className={styles.icon}>
                                <FaLinkedinIn />
                            </a>
                            <a href="#" className={styles.icon}>
                                <FaGithub />
                            </a>
                        </div>
                    </Col>
                    <Col md={4} className={styles.footerSection}>
                        <h5 className={styles.footerHeading}>Contact Us</h5>
                        <p className={styles.footerText}>
                            Email: support@taskmanager.com
                        </p>
                        <p className={styles.footerText}>
                            Phone: +1 234 567 890
                        </p>
                        <p className={styles.footerText}>
                            Address: 123 Task St, Unknown City
                        </p>
                    </Col>
                </Row>
                <Row className="text-center mt-4">
                    <Col>
                        <p className={styles.footerCopyright}>
                            &copy; {new Date().getFullYear()} Task Manager. All rights
                            reserved.
                        </p>
                    </Col>
                </Row>
            </Container>
        </footer>
    );
};

export default Footer;
