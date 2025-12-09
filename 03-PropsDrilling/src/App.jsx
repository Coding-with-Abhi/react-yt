import React from 'react'
import Card from './component/Card'

const App = () => {
  return (
    <div className='parent'>
      <Card user='Mohit' age={27} img='https://images.unsplash.com/photo-1760083139794-3d6d69faabe1?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxNzJ8fHxlbnwwfHx8fHw%3D&auto=format&fit=crop&q=60&w=900' about='hi my name is mohit and im a software developer'/>
      <Card user='Shivani' age={20} img='https://images.unsplash.com/photo-1760441114242-81cd0a9ff510?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwyM3x8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=60&w=1600' about='hi my name is shivani and im a software tester'/>
      <Card user='Sunita' age={20} img='https://images.unsplash.com/photo-1760463306206-b2fa488a7a44?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwyNnx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=60&w=1600' about='hi my name is sunita and im a house wife'/>
      <Card user='Manoj' age={20} img='https://images.unsplash.com/photo-1760479099297-90f851fb0474?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwyN3x8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=60&w=1600' about='hi my name is manoj and im a OT technetian '/>
    </div>
  )
}

export default App
