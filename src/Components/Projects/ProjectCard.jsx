

const ProjectCard = ({image1,image2}) => {
  return (
    <>
        <div className='relative group w-1/2 max-sm:w-full h-full hover:rounded-4xl overflow-hidden transition-all duration-200'>
          <img className='object-cover w-full h-full object-top' src={image1}/>
      <div className='absolute opacity-0 group-hover:opacity-100 top-0 left-0 w-full h-full bg-black/20 flex items-center justify-center'>
      <h2 className='uppercase text-3xl border-2 rounded-full pt-1 px-2 font-[font1]'>Vior Le Projets</h2>
      </div>
        </div>
        <div className='relative group w-1/2 h-full max-sm:w-full hover:rounded-4xl overflow-hidden transition-all duration-200'>
          <img className='object-cover w-full h-full object-top' src={image2}/>
      <div className='absolute opacity-0 group-hover:opacity-100 top-0 left-0 w-full h-full bg-black/20 flex items-center justify-center'>
      <h2 className='uppercase text-3xl border-2 rounded-full pt-1 px-2 font-[font1]'>Vior Le Projets</h2>
      </div>
        </div>
    </>
  )
}

export default ProjectCard