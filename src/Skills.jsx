import React from 'react';
import './Skills.css'
import { FaRegCircleCheck } from "react-icons/fa6";
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaPython, FaGitAlt } from 'react-icons/fa';
import { SiTailwindcss, SiNextdotjs, SiPytorch, SiScikitlearn } from 'react-icons/si';

const groups = [
  {
    name: 'Front end',
    skills: [
      ['HTML', FaHtml5],
      ['CSS', FaCss3Alt],
      ['JavaScript', FaJs],
      ['React', FaReact],
      ['Next.js', SiNextdotjs],
      ['Tailwind CSS', SiTailwindcss],
    ],
  },
  {
    name: 'Security research',
    skills: [
      ['Python', FaPython],
      ['PyTorch', SiPytorch],
      ['scikit-learn', SiScikitlearn],
    ],
  },
  { name: 'Tools', skills: [['Git and GitHub', FaGitAlt]] },
];

const softSkills = ['Communication', 'Problem-solving', 'Team collaboration', 'Adaptability', 'Time management'];

// `link` is the page where anyone can verify the certificate.
const certificates = [
  { name: 'Cybersecurity, 13-week programme', by: 'ALX', date: 'April 2026', link: 'https://savanna.alxafrica.com/certificates/65f2MXNTrJ' },
  { name: 'Foundations of Cybersecurity', by: 'Google on Coursera', date: 'November 2025', link: 'https://coursera.org/verify/QQC3V5YJLXW1' },
  { name: 'Frontend Development', by: 'ToshConsult Inc.', date: '2023' },
];

const Skills = () => {
  return (
    <section id='skills' className='skil' >
      <main className='third'>
        <h2>My Skills</h2>
        <div className='skillss'>
            <div className='technical'>
                <h3>Technical Skills</h3>
                <div className='tech'>
                  {groups.map(({ name, skills }) => (
                    <div key={name}>
                      <h4>{name}</h4>
                      <ul className='skill-list'>
                        {skills.map(([skill, Icon]) => <li key={skill}><Icon aria-hidden='true' /> {skill}</li>)}
                      </ul>
                    </div>
                  ))}
                </div>
            </div>
            <div className='sof'>
                <div className='soft'>
                <h3>Soft Skills</h3>
                <div className='sosk'>
                    {softSkills.map((skill) => <div className='tag' key={skill}><FaRegCircleCheck /><p>{skill}</p></div>)}
                </div>
                </div>
                <div className='sofg'>
                    <h3>Education</h3>
                    <div className='course'>
                        <h4>BSc in Computer Science, First Class Honours</h4>
                        <p>Kwara State University, 2024. CGPA 3.80/4.00</p>
                    </div>
                    <h3>Certifications</h3>
                    {certificates.map(({ name, by, date, link }) => (
                      <div className='course' key={name}>
                        <h4>{link ? <a href={link} target='_blank' rel='noreferrer'>{name}</a> : name}</h4>
                        <p>{by}, {date}</p>
                      </div>
                    ))}
                </div>
            </div>
        </div>
      </main>
    </section>
  );
};

export default Skills;
