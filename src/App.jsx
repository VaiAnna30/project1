import React from 'react'
import Section1 from './components/Section1/Section1.jsx'
import Section2 from './components/Section2/Section2.jsx'

const App = () => {
  const users=[
    {
      img:"https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=776&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      intro:"Lorem10 ipsum dolor sit amet consectetur adipisicing elit. Nisi laudantium illum veritatis distinctio repellat ipsa?",
      tag:"AI_ML"
    },
    {
      img:"https://plus.unsplash.com/premium_photo-1661630621969-6d9faac03f9f?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8d29ya2luZyUyMHByb2Zlc3Npb25hbHxlbnwwfHwwfHx8MA%3D%3D",
      intro:"Lorem20 ipsum dolor sit amet consectetur adipisicing elit. Nisi laudantium illum veritatis distinctio repellat ipsa?",
      tag:"WebD"
    },
    {
      img:"https://plus.unsplash.com/premium_photo-1661641353075-f0eaf2d82aae?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      intro:"Lorem30 ipsum dolor sit amet consectetur adipisicing elit. Nisi laudantium illum veritatis distinctio repellat ipsa?",
      tag:"DSA"
    },
    {
      img:"https://images.unsplash.com/photo-1600275669439-14e40452d20b?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      intro:"Lorem30 ipsum dolor sit amet consectetur adipisicing elit. Nisi laudantium illum veritatis distinctio repellat ipsa?",
      tag:"PVQ"
    }
  ]

  return (
    <>
      <Section1 users={users} />
      <Section2 />
    </>
  )
}

export default App
