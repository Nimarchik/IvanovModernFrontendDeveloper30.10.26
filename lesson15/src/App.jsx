import { useState } from 'react';
import mems from './assets/image.png'
import style from './styles/index.module.css';

function App() {
  const reactions = ['❤️', '👍', '😂', '🤮', '😕']
  const [count, setCount] = useState({ '❤️': 0, '👍': 0, '😂': 0, '🤮': 0, '😕': 0 })
  const [result, setResult] = useState(false)


  function handleClick(emoji) {
    setCount(e => ({ ...e, [emoji]: e[emoji] + 1 }))
  }

  const total = Object.entries(count).reduce((acc, item) => acc[1] > item[1] ? acc : item)
 
  return <div className={style.container}>
    <img src={mems} alt="JS Mems" className={style.memImg} />
    <ul className={style.listEmoji}>

      {reactions.map((item, index) => (
        <li key={index} className={style.listEmojiItem} onClick={() => handleClick(item)}>
          {item}
          <span className={style.span}>{count[item]}</span>
        </li>
      ))}


    </ul>
    <button onClick={() => setResult(!result)}>Show Result</button>
    <p className={!result ? style.show : style.hide}>{total}</p>

  </div>

}

export default App
