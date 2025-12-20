import { useState } from "react";
import Card from "../components/Card";

function TodoPage(){
    const [items,setItems]=useState(["apple","banana"]);
    const [inputValue,setInputValue]=useState("");
   
    function handleAdd(){
        if(inputValue.trim()!=""){
            items.push(inputValue);
            setItems([...items]);
            setInputValue("");
        }
    }
    return(
        <>
        <main className="min-h-screen w-screen flex flex-col justify-center items-center">
            <h1 className="uppercase font-bold mb-5" >Welcome to TODO</h1>
            <section>
                <input value={inputValue} onChange={(e)=>setInputValue(e.target.value)} type="text"/>
                <button onClick={handleAdd} className="bg-green-700">add</button>
            </section>
            <section>
                <ol className="list-decimal pl-5">
                    {items.map((value,index)=>{
                        // return <li>{value}</li>  TodoPage.jsx:25 Each child in a list should have a unique "key" prop.
                        return <li key ={index}>{value}</li> 
                    })}
                </ol>
            </section>
            <section>
               <Card title="HIMAWARI"/>
               <Card title="SaRiDa"/>
            </section>
        </main>
        </>
    )
}export default TodoPage;