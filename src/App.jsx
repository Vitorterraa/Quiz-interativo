import { useState } from 'react'


import Header from './components/Header'
import QuestionCard from './components/QuestionCard'
import { question } from './data/questions'
import styles from './App.module.css'


function App() {
  const [count, setCount] = useState(0)


  const [userAnswers, setUserAnswers] = useState([])


  const handleAnswer = (selectedOption) => {
    setUserAnswers([
      ...userAnswers,
      {
        question: question[count].question,
        selected: selectedOption,
        correct: question[count].answer,
      },
    ])


    if (count < question.length - 1) {
      setCount(count + 1)
    } else {
      setCount(question.length)
    }
  }


  const restartQuiz = () => {
    setCount(0)
    setUserAnswers([])
  }


  return (
    <div className={styles.container}>

      {count < question.length ? (
        <>
          <Header index={count} />
          <QuestionCard index={count} handleAnswer={handleAnswer} />
        </>
      ) : (
        <div className={styles.finish}>

          <button className={styles.restartButton} onClick={restartQuiz}>
            Reiniciar Quiz
          </button>

          <h2>Quiz Concluído!</h2>
          <p>Veja suas respostas:</p>

          <div className={styles.cardsContainer}>
            {userAnswers.map((item, i) => (
              <div key={i} className={styles.card}>
                <h3>{item.question}</h3>
                <p>
                  Sua resposta:{' '}
                  <span
                    className={
                      item.selected === item.correct
                        ? styles.correct
                        : styles.wrong
                    }
                  >
                    {item.selected}
                  </span>
                </p>
                {item.selected !== item.correct && (
                  <p>
                    Resposta correta:{' '}
                    <span className={styles.correct}>{item.correct}</span>
                  </p>
                )}
              </div>
            ))}
          </div>

        </div>
      )}

    </div>
  )
}


export default App
