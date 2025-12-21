import React from 'react'
import Video from '../Home/Video'
const HomeHeroText = () => {
  return (
    <div className='font-[font1] text-center pt-8 max-sm:flex max-sm:flex-col items-center justify-center max-sm:h-full'>
      <div className='max-sm:text-[3.8rem] max-sm:leading-12 text-[9.5vw] uppercase leading-[8vw]'>L'étincelle</div>
      <div className='max-sm:text-[3.8rem] max-sm:leading-12 text-[9.5vw] uppercase leading-[8vw] flex items-center justify-center'>qui
      <div className='h-[7vw] rounded-full overflow-hidden -mt-4'>
        <Video/>
      </div>
      génère</div>
      <div className='max-sm:text-[3.4rem] max-sm:leading-12 text-[9.5vw] uppercase leading-[8vw]'>la créativité</div>
      <div className='w-1/5 max-sm:w-1/2 max-sm:leading-4 text-[14px] text-right absolute right-6 max-sm:bottom-40'>
        <p>K72 est une agence qui pense chaque action pour nourrir la marque. Demain, dans 5 mois et dans 5 ans. On cherche la friction qui crée l’étincelle pour générer de l’émotion. Pour assurer une relation honnête, on est sans filtre, on dit ce qui doit être dit, on fait ce qui doit être fait.</p>
      </div>
    </div>
  )
}

export default HomeHeroText