import React from 'react'
import { useLoaderData } from 'react-router-dom'
import noodles from "../assets/noodles.png"
import { BsFillStopwatchFill } from "react-icons/bs";
import { FaHeart } from "react-icons/fa";
import "../../src/index.css"




export default function RecipeItems() {
    const allRecipes = useLoaderData()
    console.log(allRecipes)
    return (
        <>
            <div className="card-conteainer">
                {
                    allRecipes?.map((item, index) => {
                        return (
                            <div key={index} className="card">
                                <img src={noodles} width="120px" height="100px"></img>
                                <div className="card-body">
                                    <div className='title'>{item.title}</div>
                                    <div className='icon'>
                                        <div className='timer'> <BsFillStopwatchFill /></div>
                                        <FaHeart />

                                    </div>
                                    <div className='description'>{item.description}</div>
                                    <div className='ingredients'>{item.ingredients}</div>
                                    <div className='instructions'>{item.instructions}</div>

                                    <div className='time'>{item.time}</div>
                                    <div className='coverImage'>{item.coverImage}</div>




                                </div>

                            </div>



                        )

                    })

                }



            </div >
        </>

    )
}