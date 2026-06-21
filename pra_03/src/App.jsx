import React from 'react'
import Card from './components/Card'
import './App.css'



const App = () => {
  return (
    <div className='parent'>
    
      <Card name={'Rushikesh'} age={23} img={'https://images.unsplash.com/photo-1635805737707-575885ab0820?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bWFydmVsfGVufDB8fDB8fHww'} />
      <Card name={'Vaibhav'} age={20} img={'https://images.unsplash.com/photo-1593085512500-5d55148d6f0d?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'}/>
      <Card name={'Shivraj'} age={21} img={'https://plus.unsplash.com/premium_photo-1681488159219-e0f0f2542424?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'}/>

    </div>
  )
}

export default App