/* eslint-disable no-unused-vars */
import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos';
import styles from './About.module.css';

function About() {
    useEffect(() => {
        AOS.init({
          duration: 1000,
          offset: 100,
          easing: 'ease-in-out',
          delay: 100,
        });
        AOS.refresh(); 
      }, []);
      

  return (
    <div className={styles.aboutContainer} >
      <div className={styles.overlay}></div>
      <div className={styles.content}>
        <h2 className={styles.title} data-aos="fade-up">About Us</h2>
        <p className={styles.text} data-aos="fade-right">
          Our mission is to deliver high-quality services to help individuals and businesses reach their goals efficiently and effectively.
        </p>
        <p className={styles.text} data-aos="fade-left">
          We believe in empowering our clients with the right tools and resources. Our platform is designed to be user-friendly, secure, and constantly updated to keep up with the latest technology.
        </p>
        <div className={styles.valuesSection} data-aos="zoom-in">
          <h3 className={styles.subtitle}>Our Core Values</h3>
          <ul className={styles.valuesList}>
            <li data-aos="flip-right">Innovation</li>
            <li data-aos="flip-left">Commitment</li>
            <li data-aos="flip-right">Integrity</li>
            <li data-aos="flip-left">Customer Focus</li>
            <li data-aos="flip-right">Continuous Improvement</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default About;
