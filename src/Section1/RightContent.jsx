import React from 'react'
import 'remixicon/fonts/remixicon.css'
import RightCard from './RightCard'

const RightContent = (props) => {
  return (
    <div id='right' className='h-full p-2 w-2/3 flex flex-nowrap gap-10 overflow-x-auto '>
        {props.users.map(function(elem,idx){
          return <RightCard img={elem.img} key={idx} id={idx} intro={elem.intro} tag={elem.tag}/>
        })}
    </div>
  )
}

export default RightContent