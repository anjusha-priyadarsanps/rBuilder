import React from 'react'
import { MdEmail } from "react-icons/md";
import { IoIosPhonePortrait } from "react-icons/io";
import { FaWhatsapp } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
function Footer() {
  return (
     <div className='d-flex align-items-center justify-content-center text-light' style={{ height: '400px', backgroundColor: 'black' }}>
         <div className="text-center">
           <h1>Contact Us</h1>
           <h5><MdEmail />resumebuilder@gmail.com</h5>
           <h5><IoIosPhonePortrait />87435689535</h5>
           <h4 className='mt-4'>Conevnect With Us</h4>
           <div className='d-flex align-items-center justify-content-center fs-4 mt-3'>
   
             <FaWhatsapp className='me-3' />
   
             <FaInstagram className='me-3' />
             <FaLinkedin />
           </div>
           <p className='mt-3'>Designed & built with ❤️ using React</p>
   
   
         </div>
       </div>
  )
}

export default Footer