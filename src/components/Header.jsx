import React, { useState } from "react";
import logo from "../imgs/logo2.jpg"
import "./header.css"
import { Link } from "react-router-dom";

export default function Header({topRes, searchVal, setSearchVal, setFiltreRes}){
    const [loginBtn, setLoginBtn] = useState("Login")
    return (
        <div className="header">
            <div className="logo-container">
                <img src={logo} alt="logo" />
                <h3>Desi Khana</h3>
            </div>
            <div className="search">
                
                {/* <input id="search" type="text" />
                <button className="search-btn">Search</button> */}
                <input id="search" type="text" value = {searchVal} onChange={(e)=> setSearchVal(e.target.value)
                }/>
                <button className="search-btn" onClick={()=>{
                    const filtreData = topRes.filter((res)=>
                        res.card.card.info.name.toLowerCase().includes(searchVal.toLowerCase())
                    )
                    setFiltreRes(filtreData)
                }}>Search</button>
            </div>
            <div className="nav-links">
                {/* <a href="/">Home</a>
                <a href="/about">About Us</a>
                <a href="">Foods</a>
                <a href="/contact">Contact Us</a> */}
                <Link to= "/">Home</Link>
                <Link to= "/about">About Us</Link>
                <Link to= "/contact">Contact Us</Link>
                <Link to= "/restruent/123">Cart</Link>
                <button className="login-btn" onClick={()=>loginBtn === "Login"? setLoginBtn("Logout"): setLoginBtn("Login")}>{loginBtn}</button>
            </div>
        </div>
    )
}

