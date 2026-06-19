export const addTodo = (title, details, id) => {
  return {
    type: "ADD_TODO",
    payload: {
      id: Date.now(),
      title: title,
      details: details,
    }
  }
}

export const deleteTodo = (id) => {
  return {
    type: "DELETE_TODO",
    payload: id
  }
}

export const editTodo = (id, title, details) => {
  return {
    type: "EDIT_TODO",
    payload: { id, title, details }
  }
}