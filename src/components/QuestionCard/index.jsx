import { question } from "../../data/questions"
import styles from "./QuestionCard.module.css"


export default function QuestionCard({ index, handleAnswer }) {
  const currentQuestion = question[index]


  return (
    <div className={styles.card}>

      <h2 className={styles.question}>{currentQuestion.question}</h2>

      <ul className={styles.options}>
        {currentQuestion.options.map((option, i) => (
          <li key={i}>
            <button
              className={styles.optionButton}
              onClick={() => handleAnswer(option)}
            >
              {option}
            </button>
          </li>
        ))}
      </ul>

    </div>
  )
}
