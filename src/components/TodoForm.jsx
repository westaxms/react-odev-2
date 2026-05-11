import { useState } from "react"

function TodoForm({ addTask }) {
  const [input, setInput] = useState("")

  function handleSubmit(e) {
    e.preventDefault()

    if (input.trim() === "") return

    addTask(input)
    setInput("")
  }

  return (
    <form onSubmit={handleSubmit} className="form">
      <input
        type="text"
        placeholder="task..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button type="submit">
        submit
      </button>
    </form>
  )
}

export default TodoForm