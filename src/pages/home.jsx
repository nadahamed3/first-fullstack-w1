import React from 'react';

import "./home.css"
import img1 from "../assets/pic1.jpg"

const Home = () => {
    return (  //fragment
       <>
       <h1 className='card'>Home Page</h1>

       <img src={img1} alt="pic1"></img>
       </>
     );
}
 
export default Home;