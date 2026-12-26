import React, { useEffect, useState } from "react";
import ResCard from "./ResCard";
import Shimmer from "./Shimmer";
// import {cardData} from "../utils/data"
import "./body.css"
import { useOutletContext } from "react-router-dom";

export default function Bodyy(){
    // console.log(cardData)
    // let resList = cardData
    // let newCardData = cardData.slice(3)

    let {topRes, setTopRes, filtreRes, setFiltreRes} =useOutletContext()
    

    useEffect(()=>{
        fetchData()
    },[])

    const fetchData = async ()=>{
        const data  = await fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=28.5858837&lng=77.319592&collection=83645&tags=layout_CCS_NorthIndian&sortBy=&filters=&type=rcv2&offset=0&page_type=null")

        const json = await data.json()

        console.log(json.data.cards.slice(3))
        setTopRes(json.data.cards.slice(3))
        setFiltreRes(json.data.cards.slice(3))

    }

    if(topRes.length === 0){
        // return <h1>Loading......</h1>
        return <div className="res-container">
            <Shimmer/>
            <Shimmer/>
            <Shimmer/>
            <Shimmer/>
             <Shimmer/>
            <Shimmer/>
            <Shimmer/>
            <Shimmer/>
             <Shimmer/>
            <Shimmer/>
            <Shimmer/>
            <Shimmer/>
        </div>
    }

    return(
        <div className="body">
            <div className="search">                
                
                <button className="top-btn" onClick={() =>{
                    console.log(topRes)
                    topRes = topRes.filter((res)=> res.card.card.info.avgRating >= 4)
                    setFiltreRes(topRes)
                    console.log(topRes)
                }
                }>Top Rated Resturants</button>
            
        </div>
            {/* {console.log(topRes)} */}
            <div className="res-container">
                {/* <ResCard resData = {cardData[0]}/>
                <ResCard resData = {cardData[1]}/>
                <ResCard resData = {cardData[2]}/> */}
                {filtreRes.map((resturant) => (
                    <ResCard key={resturant.card.card.info.id} resData = {resturant}/>
                ))}
            </div>
        </div>
    )
}