import React, { useState } from "react";
import Modal from "./modal";
import InputForm from "./inputForm";
import { NavLink } from "react-router-dom";
import { useEffect } from "react";
export default function Navbar() {
    let token = localStorage.getItem("token");
    const [isLogin, setIsLogin] = useState(token ? true : false);
    useEffect(() => {
        setIsLogin(token ? true : false);
    })
    const[isOpen, setIsOpen] = useState(false)

    const checkLogin = () => {
        if (token) {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            setIsLogin(false);
        } else {
            setIsOpen(true);
        }
    }
    return ( 
        <>
            <header className="Navbar">
                <h2>Food Blog</h2>
                <ul>
                    <li><NavLink to="/">Home</NavLink></li>
                    <li><NavLink onClick={()=>!isLogin && setIsOpen(true)} to={isLogin ? "/myRecipe" : "/"}>My Recipe</NavLink></li>
                    <li><NavLink onClick={()=>!isLogin && setIsOpen(true)} to={isLogin ? "/favRecipe" : "/"}>Favorites</NavLink></li>
                    <li onClick={checkLogin}><p className="login">{(!isLogin) ? "Login" : "Logout"}</p></li>
                </ul>
            </header>
          {  (isOpen) && <Modal onClose={() => setIsOpen(false)}><InputForm setIsOpen={()=>setIsOpen(false)}/></Modal>}

        </>

    )
}