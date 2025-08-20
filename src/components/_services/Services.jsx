/* eslint-disable no-unused-vars */
import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import styles from './Services.module.css';
import img1 from '../../assets/imgs/pexels-olha-ruskykh-7504896.jpg';
import img2 from '../../assets/imgs/pexels-mizunokozuki-12899191.jpg';
import img3 from '../../assets/imgs/pexels-mart-production-7256451.jpg';

function Services() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      offset: 100,
      easing: 'ease-in-out',
      delay: 100,
    });
  }, []);

  return (
    <div className={`${styles.servicesSection} py-5`}>
      <div className="container">
        <h2 className={styles.title} data-aos="fade-up">Our Services</h2>
        <div className="row">
          {/* Consulting Service Card */}
          <div className="col-lg-4 col-md-6 mb-4" data-aos="fade-up" data-aos-delay="100">
            <div className={`${styles.serviceCard} card h-100`}>
              <img src={img1} className={`${styles.serviceCardImg} card-img-top`} alt="Consulting Service" />
              <div className="card-body">
                <h3 className={styles.cardTitle}>Consulting</h3>
                <p className={styles.cardText}>Professional consulting services to help you strategize and achieve your business goals.</p>
              </div>
            </div>
          </div>
          
          {/* Development Service Card */}
          <div className="col-lg-4 col-md-6 mb-4" data-aos="fade-up" data-aos-delay="200">
            <div className={`${styles.serviceCard} card h-100`}>
              <img src={img2} className={`${styles.serviceCardImg} card-img-top`} alt="Development Service" />
              <div className="card-body">
                <h3 className={styles.cardTitle}>Development</h3>
                <p className={styles.cardText}>High-quality software development services for web and mobile applications.</p>
              </div>
            </div>
          </div>

          {/* Support Service Card */}
          <div className="col-lg-4 col-md-6 mb-4" data-aos="fade-up" data-aos-delay="300">
            <div className={`${styles.serviceCard} card h-100`}>
              <img src={img3} className={`${styles.serviceCardImg} card-img-top`} alt="Support Service" />
              <div className="card-body">
                <h3 className={styles.cardTitle}>Support</h3>
                <p className={styles.cardText}>24/7 customer support to ensure a seamless experience and satisfaction.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Services;
