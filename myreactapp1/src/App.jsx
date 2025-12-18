import { useState } from 'react'
import reactLogo from './assets/react.svg'
import './App.css'
import Hello from './components/hello'
import Signupform from './components/Signupform'
import Button from './components/button'
import AddNumbers from './components/addNumbers'
import Registration from './components/Registration'


function App() {
  const [count, setCount] = useState(0)

  const courses = ["Web Development, ", "Data Science, ", "Financial Accounting"]
  const grades = {
    'c1': 'A',
    'c2': 'B',
    'c3': 'A-'
  }
  
  return (
    <div className="App">
      
      <div>
        <a href="https://vitejs.dev" target="_blank">
          <img src="/vite.svg" className="logo" alt="Vite logo" />
        </a>
        <a href="https://reactjs.org" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <Registration/>
      {/* <AddNumbers/> */}
      {/* <h1>Vite + React</h1>
      <Hello name="Samuel" msg="Hello world" age="27" sch='HOU' loc='NY' courses={courses} grades={grades} /> */}

      {/* <Hello name="Joe" msg="This is cool" grades = {grades}/> */}
      {/* <Hello name="John" msg="This is awesome" grades = {grades}/> */}
      {/* <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p> */}
    </div>
  )
}

export default App
