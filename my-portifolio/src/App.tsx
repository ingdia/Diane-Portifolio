import './App.css'
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom'
// import Hero from "./pages/HomePage"
import Header from './components/Header'
import { ThemeProvider } from './context/ThemeContext'


function App() {
 

  return (
<>
<ThemeProvider>
<Router>
     
  <Header/>
  <Routes>
    {/* <Route path='/' element={<Hero />}/> */}
  </Routes>
 
</Router>
 </ThemeProvider>
</>
  )
}

export default App
