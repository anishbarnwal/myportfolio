/* eslint-disable no-unused-vars */
// import viteLogo from '/vite.svg'
import React from 'react';
import { BrowserRouter } from "react-router-dom";
import {FaGithub} from "react-icons/fa";
import { BsLinkedin } from "react-icons/bs";
import { SiCodechef } from "react-icons/si";
import { BsInstagram } from "react-icons/bs";
import { BsFillEmojiSunglassesFill } from "react-icons/bs";

import { About, Contact, Experience, Feedbacks, Hero, Navbar, Tech, Works, StarsCanvas, IconButton,} from './components';
import StarsBurner from './components/canvas/StarBackground';
import Footer from './components/Footer';

const App = () => {
  const linkedInProfileLink = "https://www.linkedin.com/in/anish-kumar-88b637230/";
  const openLinkedInProfile = () => {
  window.open(linkedInProfileLink, '_blank');
  };

  const gitHubProfileLink = "https://github.com/anishbarnwal/";
  const openGitHubProfile = () => {
  window.open(gitHubProfileLink, '_blank');
  };
  
  const instagramProfileLink = "https://www.instagram.com/beatking_anish/";
  const openInstagramProfile = () => {
  window.open(instagramProfileLink, '_blank');
  };

  const codechefProfileLink = "https://www.codechef.com/users/anish2810";
  const openCodechefProfile = () => {
  window.open(codechefProfileLink, '_blank');
  };

   const gmailProfileLink = "https://anish8041999@gmail.com";
  const openGmailProfile = () => {
  window.open(gmailProfileLink, '_blank');
  };

  return (
    <BrowserRouter>
      <div className="relative z-0 bg-primary">
          <div className="bg-hero-pattern bg-cover bg-no-repeat bg-center">
          <Navbar/>
          <Hero/>
          </div>   
          <About />
          <Experience />
          <>
          {/* <StarsBurner/> */}
          </>
          <Works />
          <Feedbacks />

  

          <div className="relative z-0">
          
            <Tech />
            <StarsCanvas/>
            <Contact />
            <Footer/>
          </div>


          <div className="justify-end items-start h-screen absolute top-20 right-0 m-2">
          <IconButton text="Github" onClick={openGitHubProfile}>
          <FaGithub size={30}/>
          </IconButton>

          <IconButton
          text="LinkedIn" onClick={openLinkedInProfile}
          color="bg-gradient-to-tr from-blue-200 to-lightblue-500 via-blue-500">
          <BsLinkedin size={30} />
          </IconButton>

          <IconButton text="CodeChef" color="bg-primary" onClick={openCodechefProfile}>
          <SiCodechef size={30} />
          </IconButton>

          <IconButton text="Instagram" color="bg-pink-500" onClick={openInstagramProfile}>
          <BsInstagram size={30} />
          </IconButton>


          <IconButton text="HireMe" color="bg-primary" onClick={openGmailProfile}>
          <BsFillEmojiSunglassesFill size={30} />
          </IconButton>
          </div>
      </div>
    </BrowserRouter>
  )
}

export default App;
