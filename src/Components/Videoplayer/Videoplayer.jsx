import React, { useRef } from 'react'
import './Videoplayer.css'
import vid from '../../../edusity_assets/video.mp4'


const Videoplayer = ({playState,setplaystate}) => {
  const player=useRef(null);
  const closeplayer=(e)=>{
    if(e.target===player.current){
      setplaystate(false);
    }
  }
  return (
    <div className={`video-player ${playState?"":'hide'}`} ref={player} onClick={closeplayer}>
        <video src={vid}autoPlay muted controls >
        </video>
  
      
    </div>
  )
}

export default Videoplayer
