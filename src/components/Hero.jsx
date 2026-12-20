/* eslint-disable react/no-unescaped-entities */
/* eslint-disable no-unused-vars */
import {motion} from 'framer-motion';
import {styles} from '../styles';
import {ComputersCanvas} from './canvas';

const Hero = () => {
  return (
    <section className="relative w-full h-screen mx-auto">
      <div className={`${styles.paddingX} absolute inset-0 top-[120px] max-w-7xl mx-auto
      flex flex-row items-start gap-5`}>
       <div className="flex flex-col justify-center items-center mt-5">
       <div className="w-5 h-5 rounded-full bg-[#915eff]" />
       <div className="w-1 sm:h-80 h-40 violet-gradient" />
      </div>

        <div>
          <h1 className={`${styles.heroHeadText} text-white`}>Hi, I'm <span className="text-[#f4724a]"> Anish</span></h1>
          <p className={`${styles.heroSubText} mt-2 text-white-100`}>
          <span className="text-[#51f0f0]">Turning Vision Into Reality With Code And Design.</span>
          <br></br>
          As a skilled <span className="text-[#eee34a]">Java Full-Stack Developer </span>,<br></br>
          Explore my latest projects,
          showcasing my expertise in <span className="text-[rgb(83,96,242)]">ReactJs</span> <span className="text-[white]">|</span> <span className="text-[grey]">SpringBoot</span>
          </p>
        </div>
        </div>

         <ComputersCanvas/>
              <div className="absolute xs:bottom-1 bottom-32 w-full flex justify-center items-center">
              <a href="#about">
                <div className="w-[35px] h-[60px] rounded-3xl border-4 border-secondary
                flex justify-center items-start p-2">
                <motion.dev 
                animate={{
                  y: [0, 24, 0]
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  repeatType: 'loop'
                }}
                className="w-3 h-3 rounded-full bg-secondary mb-1"
                />

  

                </div>
              </a>
              </div>
    </section>
  )
}

export default Hero