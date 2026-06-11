//import { useState } from 'react'
import './App.css'

function App() {
  return (
   <>
   <section style={{textAlign:"center"}}>
   <header style={{display:"flex",justifyContent:"center",justifyContent:"space-evenly"}}>
   <img src="https://zerodha.com/static/images/logo.svg" alt="logo" height={20} width={190}></img>
   <nav style={{display:"flex",gap:"20px",alignItems:"center"}}>
    <a href="">Signup</a>
   <a href="">About</a>
   <a href="">Pricing</a>
   <a href="">Product</a>
   <a href="">Support</a>
   </nav>
   </header>
   <img src="https://zerodha.com/static/images/landing.svg" alt="" height="400%" width="100%"></img>
   <h2>Invest in everything</h2>
   <p>Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.</p>
   <button id="btn">Sign up for free</button>
   </section>
   </>
  )
}

export default App;
