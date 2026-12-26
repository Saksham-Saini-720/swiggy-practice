const fetchData = async ()=>{
        const data  = await fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=28.5858837&lng=77.319592&collection=83645&tags=layout_CCS_NorthIndian&sortBy=&filters=&type=rcv2&offset=0&page_type=null")

        const json = await data.json()

        console.log(json)
        // setTopRes(json.data.cards.slice(3))
        // setFiltreRes(json.data.cards.slice(3))

    }

    fetchData()