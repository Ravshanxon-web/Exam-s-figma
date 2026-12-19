import { Link } from 'react-router-dom'
import { newsList } from '../data'
import suv from '../assets/suv.png'
import leaf from '../assets/bargcha.svg'

function News() {
  return (
    <main className="page container">
      <h2 className="title">
        <img src={leaf} alt="" />
        Новости
        <img src={leaf} alt="" className="leaf-right" />
      </h2>
      <div className="news-grid">
        {newsList.map((item) => (
          <Link
            to={'/news/' + item.id}
            key={item.id}
            className="news-card"
            style={{ backgroundImage: `url(${suv})` }}
          >
            <span className="tag">{item.date}</span>
            <p>{item.title}</p>
          </Link>
        ))}
      </div>
    </main>
  )
}

export default News
