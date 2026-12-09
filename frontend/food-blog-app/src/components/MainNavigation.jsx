import React from 'react'
import { Outlet } from 'react-router-dom'
import NaNavbar from './Navbar'
import Footer from './Footer'

export default function MainNavigation() {
  return (
    <>
    <NaNavbar />
    <Outlet />
    <Footer/>
     </>

  )}