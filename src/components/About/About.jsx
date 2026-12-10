import './About.css'
import theme_pattern from '../../assets/theme_pattern.svg'
const About = () => {
  return (
    <div className='about' id='about'>

<div  className='about-title'>
      <h1>About Me</h1>
      <img src={theme_pattern} alt=''/>
    



    </div>
 <div className="about-section">
 
  
    <div className="about-para">
      <p>I am an experienced Frontend Developer . Throughout my career, I have had the privilege of collaborating with prestigious organizations, contributing to their success and growth. </p>
      <p>My passion for frontend development is not only reflected in my extensive experience but also in the enthusiasm and dedication I bring to each project </p>
    </div>
    <div className="About-skills">
     <div className='about-skill'><p>Html&css</p><hr style={{width:"50%"}}/></div>
     <div className='about-skill'><p>javascript</p><hr style={{width:"60%"}}/></div>
     <div className='about-skill'><p>React js</p><hr style={{width:"70%"}}/></div>
      <div className='about-skill'><p>typescript</p><hr style={{width:"50%"}}/></div>

      </div>
      <div className='about-right'>

  
  </div>
 
 </div>






    </div>
  )
}

export default About