import {  Link, NavLink, Outlet, useLocation} from 'react-router'
import './Layout.css'
import { useState } from 'react'

type NavItem ={
    to: string,
    label: string
}

const navItems: NavItem[] = [
    {to: "/", label: "About Me"},
    {to: "/experiences", label: "Experiences"},
    {to: "/projects", label: "Projects"},
    {to: "/interests", label: "Interests"},
]

function Layout(){
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const {pathname} = useLocation()
    const foundName = navItems.find((item) => pathname === item.to)

    function toggleMenu(){
        setIsMenuOpen(prev => !prev)
    }

    function closeMenu(){
        setIsMenuOpen(false)
    }

    return(
        <>
            <header className='site-header'>
                <nav className='site-nav'>
                    <Link className='brand' to={"/"} onClick={closeMenu}>Albert Bun</Link>
                    {foundName && <span className='nav-current'>{foundName.label}</span>}
                    <button type='button' className='nav-toggle' aria-controls='nav-links' aria-label='Open the menu' aria-expanded={isMenuOpen} onClick={toggleMenu}>
                        <span className='nav-toggle-bar'></span>
                        <span className='nav-toggle-bar'></span>
                        <span className='nav-toggle-bar'></span>
                    </button>
                    <div id="nav-links" className={isMenuOpen ? 'nav-links is-open' : 'nav-links'}>
                        {navItems.map((item) => (
                            <NavLink key={item.to} className="nav-link" to={item.to} onClick={closeMenu}>{item.label}</NavLink>
                        ))}
                    </div>
                </nav>
            </header>

            <main className='site-main'>
                <Outlet />
            </main>

            <footer className='site-footer'>
                <div className='footer-inner'>   
                    <p> © 2026 Albert Bun · Built with React & TypeScript</p>
                    <div className='footer-links'>
                        <a href="mailto:albert.bunwork@gmail.com">Email</a>
                        <a href="https://www.linkedin.com/in/albert-bun">LinkedIn</a>
                    </div>
                </div>
            </footer>
        </>
    )
}

export default Layout