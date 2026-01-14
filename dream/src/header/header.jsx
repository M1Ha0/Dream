import { useState } from 'react'
import classes from './header.module.scss'
import logo from './assets/logo.png'

function Header() {
  const [count, setCount] = useState(0)

  return (
    <>
    <header>
      <img src={logo} className={classes.imgLog} alt="" />
      <ul>
            <li>
              <a href="">Home</a>
            </li>
            <li>
              <a href="">About</a>
            </li>
            <li>
              <a href="">Portfolio</a>
            </li>
            <li>
              <a href="">Services</a>
            </li>
            <li>
              <button>Contact Us</button>
            </li>
          </ul>
    </header>
    </>
  )
}

export default Header
