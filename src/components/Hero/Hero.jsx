import './Hero.css'
import {motion} from 'framer-motion'
const Hero = () => {
  return (
     <motion.div
     initial={{opacity:0,y:100}}
    transition={{duration:1.5}}
    whileInView={{opacity:1,y:0}}
    viewport={{once:true}}

     className='hero' id='home'>
        <div></div>
   <h1><span>Im Salma Saad </span>,Frontend developer </h1>
   <p> Im frontend and BIS student at Assiut University. Based in the heart of Upper Egypt, I bridge the gap between business
               logic and creative interfaces. I specialize in building responsive,
               user-centric web applications that don't just look good, but drive real business value</p>
             <div className='section2'>
              <div className='hero-connect'>Connect with me</div>
              <div className='resume'>my resume</div>


</div>
    
    </motion.div>
  

  )
}

export default Hero