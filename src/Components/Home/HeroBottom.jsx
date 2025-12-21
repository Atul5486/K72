import React from 'react'
import { Link } from 'react-router-dom'

const HeroBottom = () => {
  return (
    <div className='flex items-center gap-5 font-[font2] text-[3rem] uppercase pb-2 max-sm:text-[2rem]'>
      <div className='border-2 border-white hover:text-[#D3FD50] hover:border-[#D3FD50] rounded-full cursor-pointer leading-[3.8vw] px-3 pt-2 max-sm:p-3'>
      <Link to='/projects'>Projects</Link>
      </div>
      <div className='border-2 border-white hover:text-[#D3FD50] hover:border-[#D3FD50] rounded-full cursor-pointer leading-[3.8vw] px-3 pt-2 max-sm:p-3'>
      <Link to='/agence'>Agency</Link>
      </div>
    </div>
  )
}

export default HeroBottom