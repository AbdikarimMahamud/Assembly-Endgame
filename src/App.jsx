import React from 'react'
import './App.css'
import Header from './Header'
import languages from './Languages'

function App() {

  const [currentWord,setCurrentWord]=React.useState("Reacts")
const currentWordArray=[...currentWord.toUpperCase()]

const letters='abcdefghijklmnopqrstuvwxyz'.split("")

  return (
    <>
    <Header/>
    <div className="game-status">
      <h3>You win!🏆</h3>
      <p>Well done</p>
    </div>
    <div className="language-chips">
      {languages.map(language=>(
        <button
         style={{background:language.backgroundColor,color:language.color}}
        >{language.name}</button>
      ))}
    </div>
     <div className="word-box">
    {currentWordArray.map(letter=>(
     
       <span className='word'>{letter}</span>
     
     
    ))}
     </div>
     <div className="keyboard">
      {
        letters.map((letter,index)=>(
          <button
          className='letter'
          key={index}>{letter}</button>
        )
      )
    }
     </div>
     <button className='newgame-btn'>New Game</button>
    </>
  )
}

export default App
