import React, {useState} from "react"
import { createRoot } from "react-dom/client"
import Header from "./Header"
import Bodyy from "./Bodyy"
import { Outlet } from "react-router-dom"

// import ResCard from "./ResCard"

const App = () => {

    let [topRes, setTopRes] = useState([])
    let [searchVal, setSearchVal] = useState("")
    let [filtreRes, setFiltreRes] = useState([])

    return <>
        <Header topRes = {topRes} searchVal = {searchVal} setSearchVal = {setSearchVal} setFiltreRes = {setFiltreRes}/>
        <Outlet context={{topRes, setTopRes, filtreRes, setFiltreRes}}/>
    </>
}

export default App