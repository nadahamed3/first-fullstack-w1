import React from 'react';

import "./home.css"
import img1 from "../assets/pic1.jpg"
import Button1 from '../components/button';

const Home = () => {
    return (  //fragment
       <>
       <h1 className='card'>Home Page</h1>

       <img src={img1} alt="pic1"></img>

       <Button1 />
       
       </>
     );
}
 
export default Home;