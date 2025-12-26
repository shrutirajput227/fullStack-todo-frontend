import React from 'react';
import { BiEdit } from 'react-icons/bi';
import { AiFillDelete } from 'react-icons/ai';

const ToDo = ({text, updateMode, deleteToDo}) => {
  return (
    <div>
        <div className="relative mt-4 bg-black text-white py-6 px-12 rounded-[5px]">
        <div className="text">{text}</div>
        <div className="absolute top-1/2 -translate-y-1/2 right-[20px] flex gap-1">
            <BiEdit className='cursor-pointer text-[20px]' onClick={updateMode} />
            <AiFillDelete className='cursor-pointer text-[20px]' onClick={deleteToDo} />
        </div>
        </div>
    </div>
  )
}

export default ToDo