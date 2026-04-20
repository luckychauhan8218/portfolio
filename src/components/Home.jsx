import React from 'react'
import pic from "../../public/photo.jpg"
import { FaSquareFacebook } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";
import { IoLogoGithub } from "react-icons/io";
import { FaTelegram } from "react-icons/fa6";
import { SiMysql } from "react-icons/si";
import { BiLogoSpringBoot } from "react-icons/bi";
import { FaReact } from "react-icons/fa";
import { SiHibernate } from "react-icons/si";
import { ReactTyped,Typed } from "react-typed";

function Home() {
  return (
    <>
    <div name="Home"
     className="max-w-screen-2xl container mx-auto px-4 md:px-20 my-20">
        <div className='flex flex-col md:flex-row'>
        <div className='md:w-1/2 mt-12 md:mt-24 space-y-2 order-2 md:order-1'>
        <span className='text-xl'>Welcome to My World of Code</span>
       <div className='flex space-x-1 text-2xl md:text-4xl'>
         <h1>Hello, I'm a</h1>
        {/* <span className='text-red-700 font-bold'>Developer</span> */}
        <ReactTyped className='text-red-700 font-bold text-md'
          strings={["Developer", "Programmer","Coder"]}
          typeSpeed={40}
          backSpeed={50}
          loop={true}
        />
       </div>
       <br />
        <p className='text-sm md:text-md text-justify'>As a passionate coder and aspiring software developer, I have always been driven by the challenge of solving complex problems through technology. I completed my BCA in 2022 from DIST Dhampur, Affiliated to Mahatma Jyotiba Phule Rohilkhand University (MJPRU), Bareilly and am currently pursuing my MCA at ABES Engineering College, Ghaziabad to further enhance my technical expertise. With a strong foundation in programming, I enjoy building efficient, scalable, and innovative applications.Whether it's software development and software engineering. My goal is to become a proficient full-stack developer, creating impactful solutions.</p>
        <br />
        {/*social median icons*/}
        <div className='flex flex-col  md:flex-row justify-between space-y-6 md:space-y-0'>
            <div className='space-y-2 items-center'>
            <h1 className='font-bold'>Available on</h1>
            <ul className='flex space-x-5'>
                <li>
                   <a href="https://www.facebook.com/" target='_blank'>
                <FaSquareFacebook className='text-2xl cursor-pointer'/>    
                </a>
                </li>
                
                <li>
                     < a href="https://www.linkedin.com/in/lucky-chauhan-429987291/" target='_blank'>
                <FaLinkedin className='text-2xl cursor-pointer'/>  
                </a> 
                </li>
                <li>
                    < a href="https://github.com/luckychauhan8218" target='_blank'>
                    <IoLogoGithub className='text-2xl cursor-pointer'/>   
                </a>
                 
                </li>
                <li>
                   < a href="https://web.telegram.org/k/" target='_blank'>
                <FaTelegram className='text-2xl cursor-pointer'/> 
                </a>
                    
                </li>
            </ul>
        </div>
        <div className='space-y-2'>
            <h1 className='font-bold'>Currently working on</h1>
            <div className='flex space-x-5'>
                <SiMysql className='text-xl md:text-3xl hover:scale-110 duration-200 rounded-full border-[2px]'/>
                <BiLogoSpringBoot />
                <FaReact />
                <SiHibernate />
                
            </div>
        </div>
        </div>
        </div>
        <div className='md:w-1/2 md:ml-48 md:mt-20  mt-8 order-1'>
        <img src={pic} className='rounded-full md:w-[450px] md:h-[450px]' alt="" />
        </div>
        </div>
        
    </div>
    <hr />

    </>
  )
}

export default Home
