import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [todos, setTodos] = useState([])
  const [visibleCount, setVisibleCount] = useState(5);
  const [maxTasks, setMaxTasks] = useState(6);
  const [height, setHeight] = useState(250);
  const [selectedId, setSelectedId] = useState("all");
  const [sortCompleted, setSortCompleted] = useState("none");
  const [sortAlphabetical, setSortAlphabetical] = useState("none");

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/todos')
      .then(response => response.json())
      .then(data => {
        setTodos(data.slice(0,20).map(todo=>({...todo,time:new Date().toISOString()})))
      })
      .catch(error => console.error('Error:', error))
  }, [])

const toggleComplete = (id) => {
  setTodos(prevTodos => {
    const todoToggle = prevTodos.find(t => t.id === id);

    if (todoToggle.completed) {
      const incompleteCount = prevTodos.filter(t => !t.completed).length;

      if (incompleteCount >= maxTasks) {
        alert("You can't have more than "+maxTasks+" active tasks");
        return prevTodos; 
      }
    }
    if (!todoToggle.completed) {
      const completeCount = prevTodos.filter(t => t.completed).length;

      if (completeCount >= maxTasks) {
        alert("You can't have more than "+maxTasks+" completed tasks");
        return prevTodos; 
      }
    }

    return prevTodos.map(todo =>todo.id === id ? { ...todo, completed: !todo.completed }: todo);
  });
};

const toggleDelete=(id)=>{
  setTodos(prevTodos=>prevTodos.filter(todo =>todo.id!== id));
};

const toggleTime=(id)=>{
  setTodos(prevTodos=>{
    return prevTodos.map(todo=>todo.id==id ?{...todo,time:new Date().toISOString()}:todo)
  })
}
  return (

<div>
  <div id="div1">

   <div class="filter">
       <label for="filterBoth">Filter Tasks By:</label>
        <select id="filterBoth" value={selectedId} onChange={(e) => setSelectedId(e.target.value)}>
          <option value="all">All</option>
            {[...new Set(todos.map(todo => todo.id))].map(id => (
          <option key={id} value={id}>
              ID: {id}
          </option>
          ))}
        </select>
    </div>
   
    <div class="sort" >
        <label for="sortAlphabetical">Sort:</label>
        <select
          id="sortAlphabetical"
          value={sortAlphabetical}
          onChange={(e) => setSortAlphabetical(e.target.value)}>
            <option value="asc">Alphabetical ascending</option>
            <option value="desc">Alphabetical descending</option>
        </select>
    </div>

    <div class="sort">
      <label for="sortCompleted">Sort:</label>
      <select
        id="sortCompleted"
        value={sortCompleted}
        onChange={(e) => setSortCompleted(e.target.value)}>
          <option value="desc">Time (Newest)</option>
          <option value="asc">Time (Oldest)</option>
      </select>

    </div>

  </div>

  <div id="div2">

    <div class="box"  style={{ height: `${height}px` }}>
        <p>Awaiting completion:</p>
            <ul>
              {todos
                .filter(todo => !todo.completed && (selectedId === "all" || todo.id === Number(selectedId)))
                .slice(0,visibleCount)
                .sort((a, b) => {
                if (sortAlphabetical === "asc") {
                  return a.title.localeCompare(b.title);
                }
                if (sortAlphabetical === "desc") {
                return b.title.localeCompare(a.title);
                }
                return 0;
                })
                .map(todo => (
                  <li class="task" key={todo.id}>
                    <span class="taskText">{todo.title}</span>
                    <button onClick={()=>{toggleComplete(todo.id); toggleTime(todo.id)}}>
                      Complete</button>
                  </li>
                ))}
            </ul>
        <div>
            <button id="loadMoreButton" onClick={()=>{setVisibleCount(prev=>prev+6);setMaxTasks(prev => prev+6);setHeight(prev => prev + 180)}}>Load More</button>
        </div>
    </div>

    <div class="box" style={{ height: `${height}px` }}>
              <p>Completed:</p>
        <ul>
              {todos
                .filter(todo => todo.completed && (selectedId === "all" || todo.id === Number(selectedId)))
                .slice(0,visibleCount)
                .sort((a, b) => {
                  if (!a.time || !b.time) return 0;
                  if (sortCompleted === "asc") {
                    return new Date(a.time) - new Date(b.time);
                  }
                  if (sortCompleted === "desc") {
                    return new Date(b.time) - new Date(a.time);
                  }
                  return 0;
                  })
                .map(todo => (
                  <li class="task" key={todo.id}>
                    <span class="taskText">{todo.title}</span>
                    <button onClick={()=>toggleComplete(todo.id)}>
                      Undo</button>
                    <button onClick={()=>toggleDelete(todo.id)}>Delete</button>
                      <small>
                         Completed at: {new Date(todo.time).toLocaleString()}
                      </small>
                  </li>
                ))}
        </ul>
    </div>

  </div>
</div>
  )
}

export default App
