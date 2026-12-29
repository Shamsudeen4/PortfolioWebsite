import React, { useEffect, useRef } from 'react';
import second from './Images/second.webp';
import './About.css';

function About() {
  const aboutRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // Animate once
        }
      },
      { threshold: 0.1 }
    );

    if (aboutRef.current) {
      observer.observe(aboutRef.current);
    }

    return () => observer.disconnect(); // Cleanup
  }, []);

  return (
    <section id="Aboutss">
      <main className="new fade-slide-up" ref={aboutRef}>
        <div className="a"><img src={second} 
                    loading="lazy" 
                    className="second" alt="second section" /></div>
        <div className="abt">
          <h2>About Shamsudeen</h2>
          <p>
            I’m a front-end developer and First Class Computer Science graduate based in Lagos, Nigeria. From 2023 to 2024 I was front-end team lead on an internship at ToshConsult, where I led work on more than five projects, including the company’s official website. <br /><br />
            I’ve also completed a 13-week cybersecurity programme with ALX and co-authored research on detecting network attacks. I want to build web applications that are both easy to use and secure.
          </p>
        </div>
      </main>
    </section>
  );
}

export default About;
