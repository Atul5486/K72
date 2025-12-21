import React from 'react'
import video from '../../assets/K72.mp4'
const Video = () => {
  return (
    <div className='w-full h-full'>
      <video className='h-full w-full object-cover' src={video} autoPlay muted loop></video>
    </div>
  )
}

export default Video