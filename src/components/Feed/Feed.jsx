import React, { useEffect, useState } from 'react'
import './feed.css'
import { API_KEY, valueConverter } from '../../data'
import {Link} from 'react-router-dom'
function Feed({category}) {
    const [data,setData]=useState([]);
     
   const fetchData = async () =>{
    const videoList_url =` https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&chart=mostPopular&maxResults=50&regionCode=US&videoCategoryId=${category}&key=${API_KEY}`
   await fetch(videoList_url).then(response=>response.json()).then(data=>setData(data.items))
}
  useEffect(()=>{
    fetchData();
  },[category])

    return (
        <div className='feed'>
            {data.map((item)=>{
        return(
               <Link to={`video/${item.snippet.categoryId}/${item.id.videoID}`} className='card'>
            
                <img src={item.snippet.thumbnails.medium.url} alt="" />
                <h2>{item.snippet.title}</h2>
                <h3>{item.snippet.channelTitle}</h3>
                <p>{valueConverter(item.statistics.viewCount)} views </p>
           
              </Link>
              )
                })}
        </div>
    
          
         

    )
}

export default Feed
