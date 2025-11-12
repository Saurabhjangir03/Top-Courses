import React, { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import { Filter } from './components/Filter'
import { filterData,apiUrl } from './data'
import { Cards } from './components/Cards'
import { ToastContainer ,toast} from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
export const App = () => {

   const [loading,setloading] = useState(true)
  const [courses,setcourses] = useState(" ");
  const [category,setcategory] = useState(filterData[0].title)
   
  useEffect(()=>{
  const fetchdata = async (params) => {
    setloading(true)
       try{
         const res = await fetch(apiUrl);     /*api calling  by fetch */
         const data = await res.json();      /*take  json  responcd */
         console.log(data);
         setcourses(data.data);
       }
       catch(error){
          toast.error("something is wrong")
       }

  setloading(false);

  } 
  fetchdata();
  },[])


  
  const [filters,setfilters] =  useState(filterData);

  return (
<div className='min-h-screen bg-slate-600 flex flex-col w-full'>
<Navbar/>
<Filter filters={filters} setfilter={setfilters} category={category}  setcategory= {setcategory}/>
<Cards filters={filters} courses={courses} setcourses={setcourses} loading={loading} setloading={setloading} category={category}/>
<ToastContainer />
</div>
    
  )
}
