import React from 'react'
import './App.css'
import Header from './Header'
import languages from './Languages'

function App() {

  const [currentWord,setCurrentWord]=React.useState("Python".split(""))
 
  const letters='abcdefghijklmnopqrstuvwxyz'.split("")
  const [guessedLetters,setGuessedLetters]=React.useState([])



function addNewLetter(newLetter) {
  setGuessedLetters((preGuessedLetters) =>
    preGuessedLetters.includes(newLetter)
      ? preGuessedLetters
      : [...preGuessedLetters, newLetter]
  )
 
}

function Keyboard(){
 
  return(
  letters.map((letter,index)=>{
    const isGuessed=guessedLetters.includes(letter)
    const isCorrect=isGuessed && currentWord.includes(letter)
    const isWrong=isGuessed && !currentWord.includes(letter)
    
    return(
          <button
          onClick={()=>addNewLetter(letter)}
          className='letter'
          id={index}
          key={index}>{letter.toUpperCase()}</button>
  )}
      ))
    }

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
    {currentWord.map(letter=>(
     
       <span className='word'>{letter}</span>
     
     
    ))}
     </div>
     <div className="keyboard">
      <Keyboard/>
     </div>
     <button className='newgame-btn'>New Game</button>
    </>
  )
}

export default App
