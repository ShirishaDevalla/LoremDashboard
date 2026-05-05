import { Route, Routes } from 'react-router-dom'
import './App.css'
import { HomePage } from './pages/HomePage'
import Content from './components/Content'
import MainInformation from './components/MainInformation'

function App() {
  

  return (
    <>
    <Routes>
      <Route path='/' element={<HomePage/>}/>
      <Route path='/content' element={<Content/>}/> 
      <Route path='/information' element={<MainInformation/>}/> 
    </Routes>
      
    </>
  )
}

export default App
