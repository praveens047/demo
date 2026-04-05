import {BrowserRouter, Routes,Route} from 'react-router-dom'

import Task from './components/Task.jsx'
import Forms from './components/Forms.jsx'

const App = ()=>{
  

  return(
    <BrowserRouter>
    <Routes>
      <Route path='/task' element={<Task/>}/>
      <Route path='/form' element={<Forms/>}/>
    </Routes>
  </BrowserRouter>
  )
}

export default App