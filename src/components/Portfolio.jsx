import React from 'react'
import java from "../../public/java.jpg"
import reactjs from "../../public/reactjs.jpg"
import springboot from "../../public/springboot.jpg"
import mySQL from "../../public/mySQL.jpg"
import hibernate from "../../public/hibernate.jpg"
import mongoDB from "../../public/mongodb.png"

function Portfolio() {
    const cardItem = [
  {
    id:1,
    logo:mongoDB,
    name:"MongoDB",
    desc:"NoSQL database used to store data in JSON-like format."
  },
  {
    id:2,
    logo:mySQL,
    name:"MySQL",
    desc:"Relational database used for structured data storage."
  },
  {
    id:3,
    logo:reactjs,
    name:"ReactJs",
    desc:"Frontend library used to build interactive user interfaces."
  },
  {
    id:4,
    logo:java,
    name:"Java",
    desc:"Object-oriented programming language used for backend development."
  },
  {
    id:5,
    logo:hibernate,
    name:"Hibernate",
    desc:"ORM framework used to interact with databases in Java."
  },
  {
    id:6,
    logo:springboot,
    name:"SpringBoot",
    desc:"Framework used to build REST APIs and backend applications."
  }
]
  return (
   <div name="Portfolio"className="max-w-screen-2xl container mx-auto px-4 md:px-20 mt-10">
    <div>
        <h1 className='texr-3xl font-bold mb-5'>PortFolio</h1>
        <span className='underline font-semibold'>Featured Projects</span>
     <div className='grid grid-cols-1 gap-3 my-5 md:grid-cols-4'> 
  {
    cardItem.map(({id,logo,name,desc})=>(
      <div 
        key={id}
       className='w-full border-2 rounded-lg shadow-lg p-3 cursor-pointer transform hover:scale-105 duration-300'
      >
        <img 
          src={logo} 
          className='w-[120px] h-[120px] p-1 rounded-full border-2 mx-auto' 
          alt={name} 
        />

        <div className='text-center'>
          <div className='px-2 font-bold text-xl mb-2'>{name}</div>
          <p className='px-2 text-gray-700'>{desc}</p>
        </div>

  <div className='flex gap-3 mt-4'>
  <button className='w-full bg-blue-500 hover:bg-blue-700 text-white font-semibold py-2 rounded transition duration-300'>
    Video
  </button>
  <button className='w-full bg-green-500 hover:bg-green-700 text-white font-semibold py-2 rounded transition duration-300'>
    Source Code
  </button>
</div>
      </div>
    ))
  }
</div>
    </div>
    
    </div>
  )
}

export default Portfolio
