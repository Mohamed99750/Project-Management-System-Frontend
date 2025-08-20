/* eslint-disable no-unused-vars */
// Home.js
import React from 'react';
import Navbar from '../../components/navbar/Navbar';
import styles from './Home.module.css';
import Background3D from './../../components/Background3D/Background3D';
import About from '../../components/about/About';
import Services from '../../components/_services/Services';
import Contact from '../../components/contact/Contact';
import ErrorBoundary from './../../components/errorBoundary/ErrorBoundary';
import Footer from './../../components/footer/Footer';

const Home = () => {
  return (
    <div >
      <Navbar />
      <div className={styles.overflow}>
            <ErrorBoundary>
                <Background3D />
            </ErrorBoundary>

      <div className={styles.jumbotron}>
        <div className={styles.overlay}></div>
        <div className={styles.textSection}>
          <h1 className={styles.title}>Welcome to Our Task Manager!</h1>
          <p className={styles.lead}>
            Your one-stop solution for all your needs. Join us and discover a world of services tailored just for you.
          </p>
          <div className={styles.buttonContainer}>
            <a href="#" className={`btn btn-lg ${styles.btn}`}>Login</a>
            <a href="#" className={`btn btn-lg ${styles.btn}`}>Sign Up</a>
          </div>
        </div>
        <div className={styles.animationSection}>
          <div className={styles.timeline}>
            <div className={styles.timelineItem}>
              <div className={styles.circle}></div>
              <div className={styles.content}>Task Planning</div>
            </div>
            <div className={styles.timelineItem}>
              <div className={styles.circle}></div>
              <div className={styles.content}>Execution</div>
            </div>
            <div className={styles.timelineItem}>
              <div className={styles.circle}></div>
              <div className={styles.content}>Monitoring</div>
            </div>
            <div className={styles.timelineItem}>
              <div className={styles.circle}></div>
              <div className={styles.content}>Completion</div>
            </div>
          </div>
        </div>
      </div>
      </div>
      <About />
      <Services />
      <Contact />
      <Footer/>
    </div>
  );
};

export default Home;
