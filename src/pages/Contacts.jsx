import leaf from '../assets/bargcha.svg'
import map from '../assets/xarita.png'
import pin from '../assets/joy.svg'
import metro from '../assets/metro.svg'
import calendar from '../assets/vaqt.svg'

function Contacts() {
  return (
    <main className="page container">
      <h2 className="title">
        <img src={leaf} alt="" />
        Контакты
        <img src={leaf} alt="" className="leaf-right" />
      </h2>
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
            <h3>Бассейн "На Гороховой"</h3>
            <p><img src={pin} alt="" />3-й проезд Иванова</p>
            <p><img src={metro} alt="" />м. Крестовский остров</p>
            <p><img src={calendar} alt="" />Запись по договоренности</p>
            <button className="btn-white">Записаться на сеанс</button>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Contacts
