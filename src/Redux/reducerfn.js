import initialState from "./initialState";

export default function reducerfn(state = initialState, action) {
  switch (action.type) {
    case "ADD_TODO": return {
      ...state,
      Todos: [
        ...state.Todos,
        action.payload
      ]
    }
    case "DELETE_TODO": return {
      ...state,
      Todos: state.Todos.filter(
        (todo) => todo.id != action.payload
      )
    }
    case "EDIT_TODO": return {
      ...state,
      Todos:state.Todos.map((todo) =>
        todo.id === action.payload.id
          ? { ...todo, title: action.payload.title, details: action.payload.details }
          : todo
      )
    }
    default: return state
  }
}