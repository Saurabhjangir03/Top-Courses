import React, { useState } from 'react'
import { FcLikePlaceholder,FcLike } from "react-icons/fc";
import { toast } from 'react-toastify';


export const Card = ({course}) => {
    const part = course?.description?.substring(0,100);
    const info = `${part}...`
    const [liked,setliked] = useState(false);
    function likedhandler(params) {
        setliked(!liked);
        if(!liked){
            toast.success("Liked Successfully")
        }
        if(liked){
            toast.error("Liked Removed");
            
        }
    }
  return (
    <div>
      <img src={course?.image?.url} alt={course?.image?.alt} width={200} height={200}/>
      <div>
        <button onClick={likedhandler}>
        {liked ?  <FcLike/> : <FcLikePlaceholder/>}
        </button>
      </div>
      <div>{course.title}</div>
      <div>
        {info}
      </div>

    </div>
  )
}
