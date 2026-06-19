import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../Redux/actions";

export default function Todo() {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");

  const dispatch = useDispatch();
  
  function handleAdd() {
    dispatch(addTodo(title, details));
    setDetails("");
    setTitle("");  
  }

return (
  <div>
    <input
      value={title}
      placeholder="Subject"
      onChange={(e) => setTitle(e.target.value)}
    />
    <textarea
    value={details}
      placeholder="enter you details"
      onChange={(e) => setDetails(e.target.value)}
    />
   
    <button onClick={handleAdd} >add todo</button>
  </div>
);
}