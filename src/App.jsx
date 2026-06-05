import "./App.css";
import confetti from "canvas-confetti";
import { useEffect, useState } from "react";

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");

    return saved ? JSON.parse(saved) : [];
  });

  const [newTask, setNewTask] = useState("");

  useEffect(() => {
    localStorage.setItem(
      "tasks",
      JSON.stringify(tasks)
    );
  }, [tasks]);

  function addTask() {
    if (!newTask.trim()) return;

    const task = {
      text: newTask,
      completed: false,
    };

    setTasks([...tasks, task]);

    setNewTask("");
  }

  function completeTask(index) {
    const updated = [...tasks];

    updated[index].completed =
      !updated[index].completed;

    setTasks(updated);

    if (updated[index].completed) {
      confetti({
        particleCount: 140,
        spread: 100,
        origin: {
          y: 0.6,
        },
      });
    }
  }

  function deleteTask(index) {
    const updated =
      tasks.filter(
        (_, i) => i !== index
      );

    setTasks(updated);
  }

  const completedTasks =
    tasks.filter(
      task => task.completed
    ).length;

  return (
    <div className="container">

      <h1 className="title">
        Taskify
      </h1>

      <div className="stats">

        <div className="stat-card">

          <h2>{tasks.length}</h2>

          <p>Total Tasks</p>

        </div>

        <div className="stat-card">

          <h2>{completedTasks}</h2>

          <p>Completed</p>

        </div>

      </div>

      <div className="input-section">

        <input
          className="input-box"
          value={newTask}
          placeholder="Add something..."
          onChange={(e) =>
            setNewTask(
              e.target.value
            )
          }
        />

        <button
          className="add-btn"
          onClick={addTask}
        >

          Add

        </button>

      </div>

      {

        tasks.map(
          (task,index)=>{

            return(

              <div
                className="task-card"
                key={index}
              >

                <span
                  className={
                    task.completed
                    ?
                    "completed"
                    :
                    ""
                  }
                >

                  {task.text}

                </span>

                <div className="button-group">

                  <button
                    onClick={()=>
                      completeTask(
                        index
                      )
                    }
                  >

                    ✓

                  </button>

                  <button
                    onClick={()=>
                      deleteTask(
                        index
                      )
                    }
                  >

                    ✕

                  </button>

                </div>

              </div>

            )

          }

        )

      }

    </div>
  );
}

export default App;