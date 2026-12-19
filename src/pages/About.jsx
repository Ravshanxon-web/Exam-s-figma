import suv from '../assets/suv.png'
import leaf from '../assets/bargcha.svg'

function About() {
  return (
    <main className="page container">
      <h2 className="title">
        <img src={leaf} alt="" />
        06 RitmStyle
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
    </main>
  )
}

export default About
