import React from 'react';
import './Skills.css'
import { FaGraduationCap, FaRegCircleCheck } from "react-icons/fa6";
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
    name: 'Machine learning',
    skills: [
      ['Python', FaPython],
      ['PyTorch', SiPytorch],
      ['scikit-learn', SiScikitlearn],
    ],
  },
  { name: 'Tools', skills: [['Git and GitHub', FaGitAlt]] },
];

const softSkills = ['Communication', 'Problem-solving', 'Team collaboration', 'Adaptability', 'Time management'];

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
                    <h3>Certifications or Courses</h3>
                    <div className='list'>
                    <div className='bsc'>
                        <h4><FaGraduationCap />BSc in Computer Science </h4>
                        <div>
                            <p>Kwara State University</p>
                            <p>2024</p>
                        </div>
                    </div>
                    <div className='fron'>
                        <h4><FaGraduationCap />Frontend Development </h4>
                        <div>
                            <p>ToshConsult Inc.</p>
                            <p>2023</p>
                        </div>
                    </div>
                    </div>
                </div>
            </div>
        </div>
      </main>
    </section>
  );
};

export default Skills;
