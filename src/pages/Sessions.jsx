import suv from '../assets/suv.png'
import leaf from '../assets/bargcha.svg'

function Sessions() {
  return (
    <main className="page container">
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
          <p>RitmStyle  полным погружением под воду</p>
        </div>
        <div className="session" style={{ backgroundImage: `url(${suv})` }}>
          <p>RitmStyle для беременных</p>
        </div>
        <div className="session" style={{ backgroundImage: `url(${suv})` }}>
          <p>RitmStyle + красочная подводная фотосессия</p>
        </div>
      </div>
    </main>
  )
}

export default Sessions
