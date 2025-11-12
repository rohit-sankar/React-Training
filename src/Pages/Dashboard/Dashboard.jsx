import React from 'react'
import { useState } from 'react'
import Modal from '../../components/Modal/Modal'

function Dashboard() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div>
    <Modal show={isOpen} close={() =>{setIsOpen(false)}}>
        <h2>Dashboard Modal</h2>
        <p>This is the dashboard modal content.</p>
    </Modal>
      <h2>Dashboard Page</h2>
      <button onClick={() => setIsOpen(true)}>Open</button>
    </div>
  )
}

export default Dashboard
