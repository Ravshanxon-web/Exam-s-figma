import { useState } from 'react'
import { reviews, text1, text2 } from '../data'
import hero from '../assets/hero.png'
import suv from '../assets/suv.png'
import leaf from '../assets/bargcha.svg'
import certificate from '../assets/sertifikat.png'
import map from '../assets/xarita.png'
import pin from '../assets/joy.svg'
import metro from '../assets/metro.svg'
import calendar from '../assets/vaqt.svg'

function Home() {
  const [index, setIndex] = useState(1)
  const left = (index + reviews.length - 1) % reviews.length
  const right = (index + 1) % reviews.length

  return (
    <main>
      <section className="hero container" style={{ backgroundImage: `url(${hero})` }}>
        <p className="hero-small">
          <img src={leaf} alt="" />
          <span>Укрепление здоровья</span>
          <img src={leaf} alt="" className="leaf-right" />
        </p>
        <h1 className="hero-big">
          Акватерапия
          <br />
          RitmStyle
        </h1>
      </section>

      <section className="block container">
        <h2 className="title">
          <img src={leaf} alt="" />
          Сеансы RitmStyle
          <img src={leaf} alt="" className="leaf-right" />
        </h2>
        <div className="sessions-grid">
          <div className="session session-big" style={{ backgroundImage: `url(${suv})` }}>
            <p>Стандартный RitmStyle</p>
          </div>
          <div className="session" style={{ backgroundImage: `url(${suv})` }}>
            <p>RitmStyle для пар</p>
          </div>
          <div className="session" style={{ backgroundImage: `url(${suv})` }}>
            <p>RitmStyle с полным погружением под воду</p>
          </div>
          <div className="session" style={{ backgroundImage: `url(${suv})` }}>
            <p>RitmStyle для беременных</p>
          </div>
          <div className="session" style={{ backgroundImage: `url(${suv})` }}>
            <p>RitmStyle + красочная подводная фотосессия</p>
          </div>
        </div>
      </section>

      <section className="block">
        <h2 className="title">
          <img src={leaf} alt="" />
          Отзывы
          <img src={leaf} alt="" className="leaf-right" />
        </h2>
        <div className="reviews-row">
          <div className="review review-faded">
            <h4>{reviews[left].name}</h4>
            <p>{text1}</p>
          </div>
          <div className="review review-main">
            <h4>{reviews[index].name}</h4>
            <p>{text1}</p>
            <p>{text2}</p>
          </div>
          <div className="review review-faded">
            <h4>{reviews[right].name}</h4>
            <p>{text1}</p>
          </div>
        </div>
        <div className="dots">
          {reviews.map((item, i) => (
            <button
              key={item.id}
              className={i === index ? 'dot dot-active' : 'dot'}
              onClick={() => setIndex(i)}
            ></button>
          ))}
        </div>
      </section>

      <section className="block container">
        <h2 className="title">
          <img src={leaf} alt="" />
          Об RitmStyle
          <img src={leaf} alt="" className="leaf-right" />
        </h2>
        <div className="about-row">
          <div className="about-text">
            <h3>RitmStyle массаж</h3>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec in purus, sed tellus eget mattis nibh quam. Eu ornare nunc, id est. Erat consectetur etiam a sit diam in imperdiet amet. Diam nisl, ipsum suscipit amet. Eleifend amet habitasse proin quis adipiscing.
            </p>
            <p>
              Nisl convallis mauris in consequat. Sit ac vitae posuere maecenas dictumst quam. Felis amet diam, non augue massa. Egestas molestie lobortis rhoncus, elit nulla nisl. Habitant tortor at tempor.
            </p>
          </div>
          <img src={suv} alt="RitmStyle массаж" />
        </div>
        <div className="about-row">
          <img src={suv} alt="RitmStyle гидротерапия" />
          <div className="about-text">
            <h3>RitmStyle гидротерапия</h3>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Arcu cras quis ac a non ut viverra turpis eget. Hendrerit quis pulvinar massa ipsum sem. Donec posuere nulla enim non neque etiam. Eros arcu, pulvinar penatibus luctus ridiculus sagittis vel nunc hac. Nisl, diam tincidunt dui viverra. Eget quis ultricies sem nunc risus senectus luctus ultricies. Enim feugiat pharetra pharetra et.
            </p>
            <p>
              Pulvinar arcu at morbi posuere cursus. Fermentum est sit enim velit ornare molestie. Ipsum nisi id sed tempor elementum. Mi nunc eget pellentesque ipsum. Suspendisse risus a id vel massa tincidunt. Hendrerit blandit in augue vel mi quam magna egestas.
            </p>
          </div>
        </div>
      </section>

      <section className="block container">
        <h2 className="title">
          <img src={leaf} alt="" />
          Стоимость сеансов
          <img src={leaf} alt="" className="leaf-right" />
        </h2>
        <div className="price-row">
          <ul className="price-list">
            <li><img src={leaf} alt="" /><span>RitmStyle с погружением</span><b>1000р.</b></li>
            <li><img src={leaf} alt="" /><span>Абонемент на RitmStyle</span><b>5500р.</b></li>
            <li><img src={leaf} alt="" /><span>RitmStyle для пар</span><b>6000р.</b></li>
            <li><img src={leaf} alt="" /><span>RitmStyle для беременных</span><b>13500р.</b></li>
            <li><img src={leaf} alt="" /><span>RitmStyle + фотосессия</span><b>11500р.</b></li>
          </ul>
          <div className="certificate">
            <img src={certificate} alt="Подарочный сертификат" />
            <p>Подарочный сертификат</p>
          </div>
        </div>
      </section>

      <section className="container">
        <div className="map-row">
          <img src={map} alt="Карта" className="map-img" />
          <div className="pool-column">
            <div className="pool">
              <h3>Бассейн WorkClass</h3>
              <p><img src={pin} alt="" />Невский 140</p>
              <p><img src={metro} alt="" />м. Спасская</p>
              <p><img src={calendar} alt="" />Запись по договоренности</p>
              <button className="btn-white">Записаться на сеанс</button>
            </div>
            <div className="pool">
              <h3>Бассейн "Ha Гороховой"</h3>
              <p><img src={pin} alt="" />3-й проезд Иванова</p>
              <p><img src={metro} alt="" />м. Крестовский остров</p>
              <p><img src={calendar} alt="" />Запись по договоренности</p>
              <button className="btn-white">Записаться на сеанс</button>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Home
