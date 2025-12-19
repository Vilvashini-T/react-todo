import { useState } from "react";

function TodoPage(){
    const [items,setItems]=useState("");
    const [inputValue,setInputValue]=useState("");
   
    function handleAdd(){
        if(inputValue.trim()!=""){
            setItems(items+inputValue+",");
            setInputValue("");
        }
    }
    return(
        <>
        <main>
            <h1>Welcome to TODO</h1>
            <section>
                <input value={inputValue} onChange={(e)=>setInputValue(e.target.value)} type="text"/>
                <button onClick={handleAdd}>add</button>
            </section>
            <section>
                <p>items: {items}</p>
            </section>
        </main>
        </>
    )
}export default TodoPage;