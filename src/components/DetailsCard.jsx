import { TrophyIcon } from 'lucide-react'
import React from 'react'

const DetailsCard= ({title,description,icon :IconComponent}) => {
  return (
    <div className='bg-black text-white md:flex flex-col '>
    <div className='  w-[100%] p-8 flex flex-col gap-3  md:w-[%] md:'>
        <div className='text-white flex gap-3  items-center'>
            <IconComponent className='size-12 '  />
            <p className='font-bold text-2xl' >{title}</p>
        </div>
        <div>
            <p>{description}</p>
        </div>
    </div>
    </div>
  )
}

export default DetailsCard