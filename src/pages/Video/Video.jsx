import React from 'react'
import './Video.css'
import { Playvideo } from '../Play/Playvideo.jsx'
import { Recommended } from '../../components/recommeded/recommended.jsx'
import { useParams } from 'react-router-dom'
const Video = () => {

  const {videoId} = useParams();

  return (
    <div className='play-container'>
          <Playvideo videoId={videoId}/>
          <Recommended/>

    </div>
  )
}

export default Video