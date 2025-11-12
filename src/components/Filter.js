import React from 'react'

export const Filter = ({filters,setfilters,category,setcategory}) => {
  function btnhandler(title) {
     setcategory(title)


  }
  return (
   
   <div className='flex gap-5  flex-wrap mx-auto mt-5  '>
    {filters.map((filter)  => {
           return <button
           onClick={()  =>btnhandler(filter.title)}
           className='font-semibold text-white text-xl bg-bgDark  rounded py-1 px-2 focus:border-2 border-white '
            key={filter.id}>{filter.title}</button>
    })}
    </div>

  
   
  )
}
