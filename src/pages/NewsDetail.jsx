import { useParams } from 'react-router-dom'
import { newsList } from '../data'
import suv from '../assets/suv.png'
import leaf from '../assets/bargcha.svg'

function NewsDetail() {
  const { id } = useParams()
  const news = newsList.find((item) => item.id === Number(id))

  if (!news) {
    return (
      <main className="page container">
        <h2 className="title">Новость не найдена</h2>
      </main>
    )
  }

  return (
    <main className="page container">
      <h2 className="title">
        <img src={leaf} alt="" />
        {news.title}
        <img src={leaf} alt="" className="leaf-right" />
      </h2>
      <div className="detail-row">
        <div className="detail-text">
          <span className="tag">{news.date}</span>
          <h3>{news.title}</h3>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec in purus, sed tellus eget mattis nibh quam. Eu ornare nunc, id est. Erat consectetur etiam a sit diam in imperdiet amet. Diam nisl, ipsum suscipit amet. Eleifend amet habitasse proin quis adipiscing.
          </p>
          <p>
            Nisl convallis mauris in consequat. Sit ac vitae posuere maecenas dictumst quam. Felis amet diam, non augue massa. Egestas molestie lobortis rhoncus, elit nulla nisl. Habitant tortor at tempor.
          </p>
          <p>
            Pulvinar arcu at morbi posuere cursus. Fermentum est sit enim velit ornare molestie. Ipsum nisi id sed tempor elementum.
          </p>
        </div>
        <img src={suv} alt={news.title} />
      </div>
    </main>
  )
}

export default NewsDetail
