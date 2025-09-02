import LudoBoard from './LudoBoard'
import './App.css'
import TodoList from './TodoList'
import Lottery from './Lottery'


function App() {


  return (
    <>
      {/* <LudoBoard/> */}
      {/* <TodoList /> */}
      <Lottery n={3} winningSum={15}/>
      <Lottery n={7} winningSum={35}/>
      {/* <Ticket ticket ={[0,1,2]}/>
      <Ticket ticket ={[0,1,2,4,5]}/> */}
    </>
  )
}

export default App
