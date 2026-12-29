import React from 'react'
import { FaEye, FaGithub } from "react-icons/fa6";
import './Project.css'
import passwordChecker from './Images/passwordchecker.webp'
import elan from './Images/elanfits.webp'
import tosh from './Images/toshy.webp'
import web3kwara from './Images/webkwaraa.webp'

// Add a project here and it appears on the page. Use `image` for a screenshot,
// or `results` for a project that has figures to show instead.
const projects = [
  {
    title: 'Password Checker',
    text: 'Rates how strong a password is and checks it against known data breaches, without the password ever leaving the browser',
    tags: ['JavaScript', 'HTML', 'CSS', 'Security'],
    live: 'https://password-strength-checker-live.vercel.app',
    code: 'https://github.com/Shamsudeen4/password-strength-checker',
    image: passwordChecker,
    imagePosition: 'center top',
  },
  {
    title: 'Network Intrusion Detection',
    text: 'Research with Dominic Chukwunonso Okeke: does stacking TabNet with XGBoost catch more attacks? We found no evidence that it does.',
    tags: ['Python', 'XGBoost', 'TabNet', 'PyTorch'],
    code: 'https://github.com/Shamsudeen4/stacked-tabnet-xgboost-nids',
    results: {
      caption: 'Binary accuracy on CIC-IDS2017, mean of six runs',
      rows: [
        ['XGBoost', '99.79%'],
        ['Stacked model', '99.73%'],
        ['TabNet', '97.24%'],
      ],
    },
  },
  {
    title: 'Elan Fits',
    text: 'Online store for handcrafted leather footwear, with a cart and checkout on WhatsApp',
    tags: ['Next.js', 'React', 'TailwindCSS'],
    live: 'https://elan-fits.vercel.app',
    code: 'https://github.com/Shamsudeen4/elan-fits',
    image: elan,
  },
  {
    title: 'ToshConsult Website',
    text: 'Access the Dream Courses of your Career',
    tags: ['React', 'TailwindCSS', 'Responsive'],
    live: 'https://tosh-website.vercel.app/',
    image: tosh,
  },
  {
    title: 'Web3kwara Website',
    text: 'Empowering a Digital Future',
    tags: ['React', 'TailwindCSS', 'Responsive'],
    live: 'https://web3-kwara-x.vercel.app/',
    image: web3kwara,
  },
]

function Project() {
  return (
    <section id='Projectss'>
      <h1 className='hed'>My Projects</h1>
      {projects.map(({ title, text, tags, live, code, image, imagePosition, results }, i) => (
        <article className='prj' key={title}>
          <div className='prj-info'>
            <div className='prj-body'>
              <p className='prj-no'>{String(i + 1).padStart(2, '0')}</p>
              <h2>{title}</h2>
              <p className='prj-text'>{text}</p>
              <div className='tags'>
                {tags.map((tag) => <span className='tagg' key={tag}>{tag}</span>)}
              </div>
              <div className='prj-links'>
                {live && (
                  <a href={live} target='_blank' rel='noreferrer' aria-label={`View ${title}`}>
                    <FaEye /> View Project
                  </a>
                )}
                {code && (
                  <a href={code} target='_blank' rel='noreferrer' aria-label={`${title} code on GitHub`}>
                    <FaGithub /> View Code
                  </a>
                )}
              </div>
            </div>
          </div>
          {image ? (
            <img className='prj-img' src={image} alt={`${title} home page`} loading='lazy' style={{ objectPosition: imagePosition }} />
          ) : (
            <div className='prj-results'>
              <dl>
                {results.rows.map(([name, value]) => (
                  <div key={name}><dt>{name}</dt><dd>{value}</dd></div>
                ))}
              </dl>
              <p>{results.caption}</p>
            </div>
          )}
        </article>
      ))}
    </section>
  )
}

export default Project
