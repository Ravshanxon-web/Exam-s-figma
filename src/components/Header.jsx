import { Link } from 'react-router-dom'
import logo from '../assets/logo.svg'

function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/">
          <img src={logo} alt="logo" />
        </Link>

        <nav className="menu">
          <Link to="/">Главная</Link>
          <Link to="/sessions">Сеансы</Link>
          <Link to="/reviews">Отзывы</Link>
          <Link to="/contacts">Контакты</Link>
          <Link to="/news">Новости</Link>
          <Link to="/about">OBo мне</Link>
          <Link to="/blog">Блог</Link>
        </nav>

        <Link to="/contacts" className="btn">
          Записаться на сеанс
        </Link>
      </div>
    </header>
  )
}

export default Header
