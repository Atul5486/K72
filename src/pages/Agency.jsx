import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { useRef } from 'react'
import {ScrollTrigger} from 'gsap/all'
import images from '../images'
gsap.registerPlugin(ScrollTrigger)

const Agency = () => {

  const imageDivRef=useRef(null);
  const imageRef=useRef(null);
  useGSAP(()=>{
    gsap.to(imageDivRef.current,{
     scrollTrigger:{
      trigger:imageDivRef.current,
      start:"top 28% ",
      end:"top -100%",
      pin:true,
      pinSpacing:true,
      pinReparent:true,
      pinType:'transform',
      scrub:2,
      anticipatePin:1,
      invalidateOnRefresh:true,
      onUpdate:function(elem){
        const imageIndex=Math.floor(elem.progress*images.length);
        imageRef.current.src=images[imageIndex-1];
      },
    }
    })
  })
  return (
    
    <div className='pb-10 overflow-hidden'>
      <div className='page section1 py-1 relative'>
        <div ref={imageDivRef} className='absolute h-[20vw] overflow-hidden w-[15vw] rounded-xl top-0 left-[31vw] -z-1'>
        <img ref={imageRef} className='h-full w-full object-cover' alt='avtaar'/>
        </div>
      <div className='relative font-[font2]'>
      <div className=' mt-80'>
        <h1 className='text-[19vw] text-center leading-[17vw] uppercase'>Soixan7e<br/>
        Douze</h1>
      </div>
      </div>
      <div className='max-sm:pl-[20%] pl-[45%] text-justify mt-20 pr-5 font-[font1]'>
        <p className=' text-2xl font-bold leading-6'>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;"Notre curiosité nourrit notre créativité. On reste humbles et on dit non aux gros egos, même le vôtre. Une marque est vivante. Elle a des valeurs, une personnalité, une histoire. Si on oublie ça, on peut faire de bons chiffres à court terme, mais on la tue à long terme. C'est pour ça qu'on s'engage à donner de la perspective, pour bâtir des marques influentes."</p> 
        </div>
      </div>
      {/* <div className='section2 h-screen'>
        
      </div> */}
    </div>
  )
}

export default Agency