import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Navbar from './Navbar'
import Home from './Home'

function App() {

  const title = "Welcome to the new Blog";
  const likes = "50"
 
  return (
    <div className='App'>
      <Navbar />
      <div className='Content'>
        <Home />
      </div>
    </div>
  );
}


export default App;