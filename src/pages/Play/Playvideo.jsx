import React from 'react'
import './Playvideo.css'
// import video1 from '../../assets/video.mp4'
import like from '../../assets/like.png'
import dislike from '../../assets/dislike.png'
import save from '../../assets/save.png'
import share from '../../assets/share.png'
import jack from '../../assets/jack.png'
import user_profile from '../../assets/user_profile.jpg'


export const Playvideo = ({videoId}) => {
const fetchVideodata = async 

  return (
    <>
    <div className='paly-video'>
       <iframe src={`https://www.youtube.com/embed/${videoId}?autoplay=1`} frameborder="0" allow="accelerometer;clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        <h3>best channel to learn web development</h3>
        <div className='play-vid-info'>
        <p>12312 views &bull; 2 daysago</p>
          <div>
             <span><img src={like} alt="" />125</span>
             <span><img src={dislike} alt="" />1</span>
             <span><img src={share} alt="" />share</span>
             <span><img src={save} alt="" />save</span>
        
        </div>
        </div>
        <hr/>
        <div className='publisher'>
             <img src={jack} alt="" />
             <div>
               <p>Great Yuvaraj</p>
               <span>10M Subscribers</span>
             </div>
             <button>Subscribe</button>
        </div>
        <div className='vid-des'>
             <p>channel thats shows love of cricket</p>
             <p>Subsribe to learn cricket knowledge and play save</p>
             <hr/>
             <h4>130 comments</h4>
             <div className='comment'>
               <img src={user_profile} alt="" />
               <div>
                <h3>Bitz scarry <span> 1 day ago</span></h3>
                <p>hello am wiz am learning frontend development for 1 month but i didn't complete any useful projects i need to improve pls hlp me</p>
                <div className='comment-action'>
                  <img src={like} alt="" /><span>125</span> 
                  <img src={dislike} alt="" /><span>1</span>
                </div>
               </div>
             </div>
                          <div className='comment'>
               <img src={user_profile} alt="" />
               <div>
                <h3>Bitz scarry <span> 1 day ago</span></h3>
                <p>hello am wiz am learning frontend development for 1 month but i didn't complete any useful projects i need to improve pls hlp me</p>
                <div className='comment-action'>
                  <img src={like} alt="" /><span>125</span> 
                  <img src={dislike} alt="" /><span>1</span>
                </div>
               </div>
             </div>
                          <div className='comment'>
               <img src={user_profile} alt="" />
               <div>
                <h3>Bitz scarry <span> 1 day ago</span></h3>
                <p>hello am wiz am learning frontend development for 1 month but i didn't complete any useful projects i need to improve pls hlp me</p>
                <div className='comment-action'>
                  <img src={like} alt="" /><span>125</span> 
                  <img src={dislike} alt="" /><span>1</span>
                </div>
               </div>
             </div>
                          <div className='comment'>
               <img src={user_profile} alt="" />
               <div>
                <h3>Bitz scarry <span> 1 day ago</span></h3>
                <p>hello am wiz am learning frontend development for 1 month but i didn't complete any useful projects i need to improve pls hlp me</p>
                <div className='comment-action'>
                  <img src={like} alt="" /><span>125</span> 
                  <img src={dislike} alt="" /><span>1</span>
                </div>
               </div>
             </div>
        </div>
    </div> 
    </>
  )
}

