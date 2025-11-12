import React from 'react'
import { Card } from './Card';
import { Spinner } from './Spinner';

export const Cards = ({courses,setcourses,loading,setloading ,category,filters}) => {
 const allcourses = Object.values(courses).flat();
 const filteredcourses = category === "All" ? allcourses: courses[category];
 

  return (
  <div>
    {loading ? (<Spinner/>) : (
         <div>
   {
    filteredcourses.map((course) =>{
        return <Card key={course.id} course={course}/>
    })
   }
   </div>
    )}
  </div>
  )
}
