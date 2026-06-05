import { useState,useEffect } from "react"

function App() {

  const [tasks,setTasks] = useState(()=>{

  const savedTasks =
    localStorage.getItem(
      "tasks"
    )

  if(savedTasks){

    return JSON.parse(
      savedTasks
    )

  }

  return []

})
useEffect(()=>{

  localStorage.setItem(
    "tasks",
    JSON.stringify(tasks)
  )

},[tasks])

  const [newTask,setNewTask] = useState("")

  function addTask(){

  const taskObject={

    text:newTask,

    completed:false

  }

  setTasks(

    [...tasks,taskObject]

  )

  setNewTask("")

}

  return (

    <div style={{
      padding:"30px",
      fontFamily:"Arial"
    }}>

      <h1>Student Dashboard</h1>

      <input

        value={newTask}

        onChange={(event)=>{

          setNewTask(
            event.target.value
          )

        }}

        placeholder="Enter Task"

      />

      <button
        onClick={addTask}
      >

        Add

      </button>

      {

       tasks.map((task,index)=>{

  return(

    <div
      style={{
        border:"1px solid black",
        padding:"15px",
        margin:"10px",
        borderRadius:"10px"
      }}
    >

      <span style={{

textDecoration:

task.completed

?

"line-through"

:

"none"

}}>

{task.text}

</span>
     <button

onClick={()=>{

const updatedTasks=[...tasks]

updatedTasks[index].completed=

!updatedTasks[index].completed

setTasks(updatedTasks)

}}

>

Complete

</button>
      <button

        onClick={()=>{

          const updatedTasks =
            tasks.filter(
              (_,i)=> i!==index
            )

          setTasks(updatedTasks)

        }}

      >

        Delete

      </button>

    </div>

  )

})

      }

    </div>

  )

}

export default App