import { Link } from 'react-router-dom'
import { newsList } from '../data'
import suv from '../assets/suv.png'
import leaf from '../assets/bargcha.svg'

function Blog() {
  return (
    <main className="page container">
      <h2 className="title">
        <img src={leaf} alt="" />
        Блог
        <img src={leaf} alt="" className="leaf-right" />
      </h2>
      <div className="blog-list">
        {newsList.slice(0, 2).map((item) => (
          <div key={item.id} className="blog-card">
            <img src={suv} alt={item.title} />
            <div className="blog-text">
              <span className="tag">{item.date}</span>
              <h3>{item.title}</h3>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec in purus, sed tellus eget mattis nibh quam. Eu ornare nunc, id est. Erat consectetur etiam a sit diam in imperdiet amet. Diam nisl, ipsum suscipit amet. Eleifend amet habitasse proin quis adipiscing. Nisl convallis mauris in consequat. Sit ac vitae posuere maecenas dictumst quam.
              </p>
              <Link to={'/news/' + item.id} className="btn">
                Читать далее
              </Link>
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}

export default Blog
