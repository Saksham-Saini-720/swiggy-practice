import React, { useEffect, useState } from "react";

const ResMenu = () =>{

    let [hotel, setHotel] = useState([])

    useEffect(()=>{
        fetchData()
    },[])

    const fetchData = async() =>{
        let data = await fetch("https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=28.5858837&lng=77.319592&restaurantId=12489&catalog_qa=undefined&submitAction=ENTER")

        let json = await data.json()

        console.log(json)
    }
    return(
        <div>
            <div>
                <h1>name</h1>
                <h2>Menu</h2>
                <ul>
                    <li>1</li>
                    <li>1</li>
                    <li>1</li>
                    <li>1</li>
                </ul>
            </div>
        </div>
    )
}

export default ResMenu