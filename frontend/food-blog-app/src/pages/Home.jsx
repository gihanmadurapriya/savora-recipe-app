import React from 'react'
import noodles from '../assets/noodles.png'
import "../../src/index.css"
import RecipeItems from '../components/RecipeItems'
import { useNavigate } from 'react-router-dom'


export default function Home() {   

    const navigate = useNavigate();
    return (
        <>
   
            <section className="home">
                <div className="left">
                    <h1>Food Recipe</h1>
                    <h5>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters</h5>
                    <button onClick={()=> navigate("/addRecipe")}>Share Your Recipe</button>
                </div>
                <div className="right">
                    <img src={noodles} alt="Noodles" width="320px" height="300px" />
                </div>
            </section>
            <div className="bg">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320"><path fill="#d4f6e8" fillOpacity="1" d="M0,32L34.3,48C68.6,64,137,96,206,128C274.3,160,343,192,411,197.3C480,203,549,181,617,160C685.7,139,754,117,823,112C891.4,107,960,117,1029,154.7C1097.1,192,1166,256,1234,234.7C1302.9,213,1371,107,1406,53.3L1440,0L1440,320L1405.7,320C1371.4,320,1303,320,1234,320C1165.7,320,1097,320,1029,320C960,320,891,320,823,320C754.3,320,686,320,617,320C548.6,320,480,320,411,320C342.9,320,274,320,206,320C137.1,320,69,320,34,320L0,320Z"></path></svg>
                </div>

                <div className="recipe">
                    <RecipeItems />
                </div>
             
        </>
    )
}