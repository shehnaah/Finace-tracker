import React from 'react'
import './landing.css'
import { Link } from 'react-router-dom'
import mobile from  '../../assets/mobile.jpg'

function Landing() {
  return (
    <section className='landing-page'>
<div className='hero-content'>
<div className='hero-script'>
              <h1> Simplify Spending. Master Saving.</h1>
  <Link to={'/dashboard'}>
                <button className=" start-btn"
        >Get Started</button>
  
</Link>    
</div> 
{/* <div className="hero-mobile">
  <img src={mobile} alt="" />
</div> */}

</div>      
    </section>
  )
}

export default Landing
