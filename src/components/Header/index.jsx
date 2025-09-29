import styles from "./Header.module.css"
import { useState, useEffect } from "react";



export default function Header() {
const [seconds, setSeconds] = useState(0);

  useEffect(() => {

    const interval = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);


    return () => clearInterval(interval);
  }, []);   

  return (

    <>
    
    
    <header className={styles.header}>
      <h1>Quiz interativo</h1>

      <span></span>


      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h1>Tempo:  {seconds}</h1>
    </div>
    </header>


    
    </>
  );
}

