import {useState,useEffect} from "react";

function Counter(){
    const [count,setcount]=useState(0);
    function increase(){
        setcount(count+1);
    }
    function decrease(){
        setcount(count-1);
    }
    useEffect(()=>{
        console.log("count updated");
    },[count]);
    return(
        <>
        <h3>Counter app</h3>
        <p>{count}</p>
        <button onClick={increase}>Increase</button>
        <button onClick={decrease}>Decrease</button>
        </>
    )
}
export default Counter