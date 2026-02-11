import React from 'react'
import Navbar from './Navbar'
import 'bootstrap/dist/css/bootstrap.min.css';
import Button from 'react-bootstrap/Button';
import Cards from './Cards';
const App = () => {
  const name = "Bhuwan"
  const age = 22
  return (
    <>
    <div className='text-red-500'>
      <Navbar />
     <Button variant="danger">Danger</Button>
      <Cards name={name} age={age} />
    </div>
    </>
  )
}

export default App