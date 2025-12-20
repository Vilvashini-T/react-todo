import { useState } from "react";
import Card from "../components/Card";

function TodoPage(){
    const [items,setItems]=useState([]);
    const [inputValue,setInputValue]=useState("");
   
    function handleAdd(){
        if(inputValue.trim()!=""){
            items.push(inputValue);
            setItems([...items]);
            setInputValue("");
        }
    }
    function handleDelete(idx){
        let temp=[];
        for(let i=0;i<items.length;i++){
            if(i!=idx)
                temp.push(items[i]);
        }setItems(temp);
    }
    function handleEdit(idx){
        let newValue = prompt("enter new value");
        if(newValue!=null && newValue.trim()!=""){
            let temp=[];
            for(let i=0;i<items.length;i++){
                if(i==idx) temp.push(newValue);
                else temp.push(items[i])
            }setItems(temp);
        }
        else
            alert("Invalid data");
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
                        return <Card  
                        key ={index} 
                        id={index} 
                        title={value}
                        handleDelete={handleDelete}//handleDelete or fn ={{handleDelete}}  
                        handleEdit={handleEdit}/> ;
                    })}                                 
                </ol>
            </section>
        </main>
        </>
    )
}export default TodoPage;