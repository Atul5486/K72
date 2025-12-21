import React from 'react'
import Video from '../Components/Home/Video'
import HeroBottom from '../Components/Home/HeroBottom'
import HomeHeroText from '../Components/Home/HomeHeroText'
const Home = () => {
  return (
    <div>
    <div className='w-screen h-screen fixed'>
    <Video/>
    </div>
    <div className='w-screen h-screen relative flex flex-col items-center justify-between'>
    <HomeHeroText/>
    <HeroBottom/>
    </div>
    </div>
  )
}

export default Home