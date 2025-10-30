import React from 'react'
import "./Header.scss"
import { Link } from 'react-router-dom'
import wishImage from "../../assets/svg/wish.svg"

function Header() {
  return (
    <header className='header' >
            <div className='header-top'>
                <p>Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%! <Link>ShopNow</Link> </p>
                <div className='select'>
                    <select>
                    <option value="">ENGLISH</option>
                    <option value="">KGZ</option>
                    <option value="">RUS</option>
                </select>
                </div>
                
            </div>
            <nav className='nav'>
                <div className='nav-left'>
                    <Link to={"/"}>Exclusive</Link>
                    <ul className='text-01'>
                        <li>
                            <Link to={"/"}>Home</Link>
                        </li>
                        <li>
                            <Link to={"/contact"}>Contact</Link>
                        </li>
                        <li>
                            <Link to={"/about"}>About</Link>
                        </li>
                        <li>
                            <Link to={"/register"}>Sign up</Link>
                        </li>
                         <li>
                            <Link to={"/create"}>Create</Link>
                        </li>
                    </ul>
                </div>
                <div className='nav-right'>
                    <div className='search'>
                        <input className='input' type="text" placeholder='What are you looking for?' />
                        <img src="" alt="" />
                    </div>
                    <Link to="/wishlist">
                        <img src={wishImage} alt="" />
                    </Link>
                </div>
            </nav>
            <br />
            <hr />
        </header>
  )
}

export default Header
