import React from 'react'

const RightCard = (props) => {
  return (
    <div className='h-full w-80 overflow-hidden relative rounded-4xl shrink-0 '>
        <img className='h-full w-full object-cover' src={props.img} alt="" />
        <div className='absolute top-0 left-0 h-full w-full  p-10 flex flex-col justify-between'>
            <h2 className='text-2xl font-medium bg-white rounded-full h-10 w-10 flex justify-center items-center'>{props.id+1}</h2>
            <div >
                <p className='text-white leading-[1.3] mb-10'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eveniet sapiente autem debitis.</p>
                <button ><span className='bg-blue-500 rounded-full text-[17px]  text-white px-5 py-[3.5px]'>{props.tag}</span><i  className="bg-blue-500 text-white ml-[110px] rounded-full   px-2 py-2 ri-arrow-right-line"></i></button>
            </div>
        </div>
    </div>
  ) 
}

export default RightCard