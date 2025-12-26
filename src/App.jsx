import { useEffect, useState } from 'react'
import './App.css';
import {BrowserRouter, Routes, Route} from "react-router-dom";
import ToDo from './components/ToDo';
import { addToDo, getAllToDo, updateToDo, deleteToDo } from './components/utils/HandleApi';

export default function App() {

  const [toDo, setToDo] = useState([]);
  const [text, setText] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);
  const [toDoId, setToDoId] = useState("");

  useEffect(() => {
    getAllToDo(setToDo);
  }, []);

  const updateMode = (_id, text) => {
    setIsUpdating(true);
    setText(text);
    setToDoId(_id);
  }

  return (
    <div className='mt-20 bg-white border border-gray-200 shadow-md rounded-lg p-6 w-[80%] mx-auto'>

      <div className="max-w-[600px] mx-auto px-4">
        <h1 className="mt-4 text-center text-xl font-bold">ToDo App</h1>

          <div className="mt-1 border border-black p-2 w-[564px] outline-none flex justify-between">
            <input type="text" placeholder='Add ToDos...' 
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="border-none outline-none w-[400px] p-2 border-b border-black" />

            <div className="bg-red-500 text-white text-center py-2 px-6 cursor-pointer" 
            onClick={ isUpdating ? () => 
              updateToDo(toDoId, text, setToDo, setText, setIsUpdating) : 
              () => addToDo(text, setText, setToDo)}>
              {isUpdating ? "Update" : "Add"}
            </div>
          </div>

          <div className="mt-4">

            {toDo.map((item) => 
            <ToDo key = {item._id} text={item.text}
            updateMode = {() => updateMode(item._id, item.text)} 
            deleteToDo = {() => deleteToDo(item._id, setToDo)}
            />)}
            

          </div>

      </div>

    </div>
  );
}