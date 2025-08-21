// Write your code here
const TodoItem = props => {
  const {eachTodo, deleteTodo} = props
  const {id, title} = eachTodo

  const onDelete = () => {
    deleteTodo(id)
  }

  return (
    <li className="each-list-item">
      <div className="bg">
        <div className="head-container">
          <p className="title">{title}</p>
        </div>
        <div className="button-container">
          <button className="delete-button" onClick={onDelete}>
            Delete
          </button>
        </div>
      </div>
    </li>
  )
}
export default TodoItem
