import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { deleteTodo, editTodo } from '../Redux/actions';

export default function Todoss() {
  const Todos = useSelector((state) => state.Todos);
  const dispatch = useDispatch();

  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDetails, setEditDetails] = useState("");

  useEffect(() => {
    localStorage.setItem("Todos", JSON.stringify(Todos));
    console.log(Todos);
  }, [Todos]);

  const startEditing = (todo) => {
    setEditingId(todo.id);
    setEditTitle(todo.title);
    setEditDetails(todo.details);
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditTitle("");
    setEditDetails("");
  };

  const saveEdit = (id) => {
    dispatch(editTodo(id, editTitle, editDetails));
    cancelEditing();
  };

  return (
    <div>
      {Todos.map((todo) => (
        <div key={todo.id}>
          {editingId === todo.id ? (
            <>
              <input
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
              />
              <input
                value={editDetails}
                onChange={(e) => setEditDetails(e.target.value)}
              />
              <button onClick={() => saveEdit(todo.id)}>save</button>
              <button onClick={cancelEditing}>cancel</button>
            </>
          ) : (
            <>
              <h1>{todo.title}</h1>
              <p>{todo.details}</p>
              <button onClick={() => dispatch(deleteTodo(todo.id))}>delete todo</button>
              <button onClick={() => startEditing(todo)}>edit todo</button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}