import { Outlet } from 'react-router'
import style from './styles/styles.module.css'
import Container from './components/Container/Container'

function App() {

  return (
    <>
      <div className={style.wrapper}>
        <Container />
        <Outlet />
      </div>
    </>
  )
}

export default App
