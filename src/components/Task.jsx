import { useState } from 'react'

import{Box,Typography,Button, TextField,List,ListItem, ListItemText} from '@mui/material'

const Task = ()=>{
  const [task,setTask] = useState('')
  const [tasks,setTasks] = useState([])

  const handleAdd = ()=>{
    if(task.trim() === '') return;
    setTasks([...tasks,task])
    setTask('')
  }

  return(
    <Box sx={{
    width: "100vw",
    height: "100vh"
  }}>
      <Typography>Todo application</Typography>

      <TextField sx={{width:"100%"}}
        label="Enter Task"
        variant="filled"
        value={task}
        size="small"
        onChange={(e)=>setTask(e.target.value)}
      />
      <Button 
        sx={{mt:2,backgroundColor:"black",color:"white",p:1}}
        variant='contained'
        size='small'
        onClick={handleAdd}
      >Add Task</Button>

      <List>
        {tasks.map((t,index)=>(
          <ListItem key={index}>
            <ListItemText primary={t}/>
          </ListItem>
        ))}
      </List>
    </Box>
  )
}

export default Task