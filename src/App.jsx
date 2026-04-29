import { useEffect, useState } from "react"

export const App = () => {
    const[advice,setAdvice]=useState("Please click the button to view the Advice");
    const[count,setCount]=useState(0);

    async function getAdvice() {
        const res=await fetch("https://api.adviceslip.com/advice");
        const data=await res.json();
        setAdvice(data.slip.advice);
        setCount((c) => c+1)    
    }
    
  return (
    <div>
        <h3>{advice}</h3>
        <button onClick={getAdvice}>Get the Advice</button>
        <Counter count={count}/>
    </div>
  );
};

function Counter({count}){
    return(
        <p>
            You have read <b>{count}</b>pieces of advice
        </p>
    )
}
export default App ;