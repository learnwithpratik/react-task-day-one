import React from 'react'
import './App.css'
const MovieArr = () => {
   const list = [
  {
    'id':'1',
    'title':'Rambo',
    'release':'1982'
  },
  {
    'id':'2',
    'title':'Terminator',
    'release':'1984'
  },
  {
    'id':'3',
    'title':'E.T.',
    'release':'1982'
  },
  {
    'id':'4',
    'title':'Matrix',
    'release':'1999'
  },
  {
    'id':'5',
    'title':'Avengers',
    'release':'2012'
  },
 ]  
  return (
   <div className='background'>
     <div className="container">
      <h1 className='title'>Day-01 - Movie List (Map)</h1>
        <div className="cards">
          <div className="content">
           {list.map((item, index)=>(
            <li key={index}>{item.title} <br /> {item.release}</li>
           ))}
          </div>
        </div>
      </div>
   </div>
  )
}

export default MovieArr;

