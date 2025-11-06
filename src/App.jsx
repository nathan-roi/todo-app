import { useState } from 'react'
import {Stack} from "@chakra-ui/react"
import TodoList from "./components/TodoList.jsx";
import FormAddTask from "./components/FormAddTask.jsx";


export default function App() {
    const [tasks, setTasks] = useState([])

    const handleDelete = (index) => {
        setTasks(prev => prev.filter((_, i) => i !== index));
    }

  return (
    <Stack gap="10" align="center">
        <FormAddTask setTasks={setTasks} />
        <TodoList taskList={tasks} onDelete={handleDelete} />
    </Stack>
  )
}