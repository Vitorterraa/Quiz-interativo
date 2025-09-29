import React from 'react';
import styles from './ScoreBoard.module.css';

function ScoreBoard({ userAnswers, onRestart }) {
  

  const totalCorrect = userAnswers.filter(a => a.isCorrect).length;
  const finalScore = userAnswers.reduce((sum, a) => sum + (a.isCorrect ? a.points : 0), 0);
  const totalQuestions = userAnswers.length;
  const percentage = Math.round((totalCorrect / totalQuestions) * 100) || 0;

  const minTime = userAnswers.reduce((min, a) => Math.min(min, a.timeSpent), Infinity);


  const getOptionLabel = (question, answer) => {
    const index = question.options.indexOf(answer);
    const labels = ["A", "B", "C", "D", "E"];
    return index !== -1 ? `${labels[index]}. ${answer}` : answer;
  };

  return (
    <div className={styles.scoreCard}>
      <h2 className={styles.finalTitle}>Resultados do Quiz</h2>
  
      <div className={styles.summary}>
        <div className={styles.summaryItem}>
          <h4>Pontuação Final</h4>
          <p className={styles.scoreValue}>{finalScore}</p> 
        </div>
        <div className={styles.summaryItem}>
          <h4>Menor Tempo</h4>
          <p className={styles.timeValue}>{minTime === Infinity ? '00:00' : `${String(minTime).padStart(2, '0')}:00`}</p>
        </div>
        <div className={styles.summaryItem}>
          <h4>Acertos</h4>
          <p className={styles.hitsValue}>{totalCorrect} ({percentage}%)</p> {/* Total e percentual */}
        </div>
      </div>


      <button className={styles.restartButton} onClick={onRestart}>
        Reiniciar Quiz
      </button>

      <h3 className={styles.detailsTitle}>Revisão das Questões</h3>
      
      {userAnswers.map((answer, index) => (
        <div 
          key={index} 

          className={`${styles.questionResult} ${answer.isCorrect ? styles.correct : styles.incorrect}`}
        >

          <h4>{index + 1}. {answer.question}</h4> 
          
          <p className={styles.detailLine}>
            **Sua Resposta:** {getOptionLabel(answer, answer.selectedOption)}
          </p>
          <p className={styles.detailLine}>
            **Resposta Correta:** {getOptionLabel(answer, answer.correctAnswer)}
          </p>
          <p className={styles.detailLine}>
            **Pontuação:** {answer.isCorrect ? `+${answer.points} pontos` : '0 pontos'}
          </p>
          <p className={styles.detailLine}>
            **Tempo Gasto:** {answer.timeSpent}s
          </p>
        </div>
      ))}
    </div>
  );
}

export default ScoreBoard;