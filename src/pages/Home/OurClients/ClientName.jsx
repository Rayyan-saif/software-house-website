import React from 'react'

const ClientName = ({img}) => {
  return (
    <div className='bg-white h-28 w-40 lg:40 lg:pt-0 lg:h-36 lg:w-40 flex-shrink-0 rounded-lg shadow-md border-2 cursor-pointer flex items-center hover:shadow-xl transition duration-300 transform hover:scale-105'>
        <div className=' w-full flex justify-center pt-1 lg:pt-1'>
          <img className='w-20 lg:w-32 bg-transparent' src={img} alt="" />
        </div>
    </div>
  )
}

export default ClientName