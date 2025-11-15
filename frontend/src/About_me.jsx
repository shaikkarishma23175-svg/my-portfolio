import React from "react";
import "./about_me.css";
import { motion } from "framer-motion";

const AboutMe = () => {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 40,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        delay: 0.2,
        duration: 0.5,
      }}
      viewport={{
        once: true,
      }}
      className="about_me"
      id="aboutMey"
    >
      <h2 className="heading">About Me</h2>
      <div className="about_me_info">
        <p className="about_me_left">
          I’m Shaik Karishma, a results-driven Full-Stack Developer specializing in the MERN stack and Java backend development. I build scalable, high-performance web applications using React, Node.js, Express.js, and MongoDB, and I have strong expertise in Core Java, OOP, JDBC, and API development.
I focus on writing clean, optimized code and enjoy solving real-world problems through technology while continuously improving my development skills.
        </p>
        <div className="about_me_right"></div>
      </div>
    </motion.div>
  );
};

export default AboutMe;
