import { Link,Route,Routes } from 'react-router-dom'
import Home from './pages/Home'
import Projects from './pages/Projects'
import Agency from './pages/Agency'
import Navbar from './Components/Navigation/Navbar'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { useLocation } from 'react-router-dom';
import FullScreenNav from './Components/Navigation/FullScreenNav'
import { useMyContext } from './Components/Contextjs/NavbarContext'
const App = () => {
   const [navOpen] = useMyContext();
  let currentPath=useLocation().pathname;
  useGSAP(function(){
    gsap.from('.main',{
      scale:0.95,
      opacity:0,
      delay:1.5
    })
  },[currentPath])
  return (
    <div className={`${navOpen ? 'h-screen text-white main overflow-x-hidden' : 'text-white main overflow-x-hidden'} `}>
    <Navbar/>
    <FullScreenNav/>
    <Routes>
    <Route path='' element={<Home/>}/>
    <Route path='/projects' element={<Projects/>}/>
    <Route path='/agence' element={<Agency/>}/>
    </Routes>
    </div>
  )
}

export default App