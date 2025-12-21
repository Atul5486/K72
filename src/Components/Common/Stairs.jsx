import { useGSAP } from '@gsap/react'
import { useRef } from 'react'
import gsap from 'gsap'
import { useLocation } from 'react-router-dom';
import { useMyContext } from '../Contextjs/NavbarContext'

const Stairs = () => {
    const stairsParent = useRef(null);
    const [navOpen] = useMyContext();
    let currentPath=useLocation().pathname;
    useGSAP(function(){
    const tl=gsap.timeline();
     tl.to(stairsParent.current,{
      display:"block",
    })
    tl.from('.stairs',{
      height:0,
      stagger:{
        amount:-0.3,
      }
    })
    tl.to('.stairs',{
      y:"100%",
      stagger:{
        amount:-0.3
      }
    })
    tl.to(stairsParent.current,{
      display:"none",
    })
    tl.to('.stairs',{
      y:"0",
    })
  },[currentPath,navOpen])
  return (
    <div className='w-screen h-full overflow-hidden'>
    <div ref={stairsParent} className='h-screen w-screen fixed top-0 z-10 w-full'>
    <div className='w-full h-full flex'>
    <div className='stairs h-full w-1/5 bg-zinc-800'></div>
    <div className='stairs h-full w-1/5 bg-zinc-800'></div>
    <div className='stairs h-full w-1/5 bg-zinc-800'></div>
    <div className='stairs h-full w-1/5 bg-zinc-800'></div>
    <div className='stairs h-full w-1/5 bg-zinc-800'></div>
    </div>
    </div>
    </div>
  )
}

export default Stairs