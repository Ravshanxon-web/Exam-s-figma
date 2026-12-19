import { useState } from 'react'
import { reviews, text1, text2 } from '../data'
import leaf from '../assets/bargcha.svg'

function Reviews() {
  const [index, setIndex] = useState(1)
  const left = (index + reviews.length - 1) % reviews.length
  const right = (index + 1) % reviews.length

  return (
    <main className="page">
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
    </main>
  )
}

export default Reviews
