import React from 'react'
import './App.css'
import Section1 from './Section1/Section1'
import Section2 from './Section2/Section2'


const App = () => {
  const users = [
    {
      img:"https://cdn.cosmos.so/25f3cf75-5bb9-4047-9ee1-035665e049b5?format=jpeg",
      intro:"",
      tag:"Satisfied"
    },
    {
      img:"https://cdn.cosmos.so/8fe410bc-5f45-44f1-8e17-c973f5bcae26?format=jpeg",
      intro:"",
      tag:"Satisfied"
    },
    {
      img:"https://cdn.cosmos.so/ee8a0926-b7dd-482e-b1da-5e2f03847de8?format=jpeg",
      intro:"",
      tag:"UnderServed"
    },
    {
      img:"https://cdn.cosmos.so/d62fc734-3e53-4fcb-b7ca-47ff0e100971?format=jpeg",
      intro:"",
      tag:"UnderServed"
    },
    {
      img:"https://cdn.cosmos.so/2fb9c557-15c7-4c5a-9d8e-a8892f9ea172.?format=jpeg",
      intro:"",
      tag:"Underbanked"
    },
  ]
  return (
    <div >
      <Section1 users={users}/>
      <Section2/>
    </div>
  )
}

export default App