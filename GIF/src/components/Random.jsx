import React, { useEffect, useState } from "react";
import axios from "axios";
import Spinner from "./Spinner";

const API_KEY="r0i0hMy83xhb1UmcZQK7ZLsyOdQoo8sH";
const Random = () =>
{

    const [gif,setgif]=useState('');
    const [loading,setloading]=useState('false');

    async function fetchData()
    {
        setloading(true);
        const url=`https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}`;
        const {data}=await axios.get(url);
        const imageSource = data.data.images.downsized_large.url;
        //console.log(imageSource);
        setgif(imageSource);
        setloading(false);
    }

    useEffect( () => {
        fetchData();
    },[])

    function clickHandler()
    {
        fetchData();
    }

    return(
        <div>
        <div className="container">
                <h2 className="heading">A Random GIF</h2>
                {
                    loading ? (<Spinner/>) : (<img src={gif}/>)
                }
                <button onClick={clickHandler}>Generate</button>
            </div>
        </div>
    );
}

export default Random;