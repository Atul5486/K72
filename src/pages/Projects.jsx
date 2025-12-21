import React from 'react'
import ProjectCard from '../Components/Projects/ProjectCard'
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/all';
import gsap from 'gsap';
import {projectImages1} from '../images.js'
import { projectImages2 } from '../images.js';
const Projects = () => {
  gsap.registerPlugin(ScrollTrigger)
useGSAP(()=>{
  gsap.from('.hero', {
      height: '50px',
      stagger: {
        amount: 0.4
      },
      scrollTrigger: {
        trigger: '.lol',
        start: 'top 100%',
        end: 'bottom -200%',
        scrub: 1,
      }
    }
  )
})
 
  return (
    <div className='p-4'>
    <div className='pt-[15%]'>
      <h2 className='font-[font1] text-[8vw] uppercase'>Projets</h2>
    </div>
    <div className='-mt-6 lol max-sm:mt-0'>
     {
      projectImages1.map((item,index)=>(
         <div key={item} className='hero w-full h-80 mb-2 gap-2 flex max-sm:flex-col cursor-pointer'>
        <ProjectCard image1={projectImages1[index]} image2={projectImages2[index]} />
      </div>
      ))
     }
    </div>
    </div>
  )
}

export default Projects