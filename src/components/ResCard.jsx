import React from "react";
import { IMG_LINK } from "../utils/links";
import "./resCard.css"

export default function ResCard(props){
    let {resData} = props;
    // console.log(props)

    let {name, cuisines, avgRating, costForTwo, areaName, sla, cloudinaryImageId} = resData.card.card.info
    return(
        <div className="res-card">
            <img src={IMG_LINK + cloudinaryImageId} alt="img" />
            <h3>{name}</h3>
            <h4>{cuisines.join(", ")}</h4>
            <h4>{avgRating}</h4>
            <h4>{costForTwo}</h4>
            <h4>{sla.slaString}</h4> 
            <h3>{areaName}</h3>           
        </div>
    )
}