import React from 'react'
import { Navbar } from '../navbar/navbar'
import { Outlet } from 'react-router'
import Footer from '../footer/footer'

export default function MainLayout() {
  return (


    <>
        <header>
            <Navbar/>
        </header>

        <main>
          <Outlet/>
        </main>

        <footer>
          <Footer/>
        </footer>
    </>
  )
}
