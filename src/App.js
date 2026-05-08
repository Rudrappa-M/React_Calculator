import Header from "./header"
// import './App.css'

import React,{useState} from "react"


import Product from "./product"

import Keypad from "./keypad"

import './App.css'


// import User  from "./User"
// function App() {
//     let counter = 0
//     return(
//         <>
//         <h1>Counter value:{counter}</h1>
//         <button onClick={updateCounter}>change</button>
//         </>
//     )
//     function updateCounter(){
//         ++counter;
//         console.log(counter)
//     }
// }
// 
// let App = ()=>
//         <div>
//             <h1>this is heading</h1>
//             <h2>this is second heading</h2>
//         </div>


// let App = function(){
// return(
//     <div>
//         <h1>this is heading</h1>
//     </div>
// )
// }
 



// class App extends React.Component {
//     state={
//         product : "Real me 8 pro",
//         price : 200000
//     }
//     constructor(){
//         super();  
//         this.updatePrice = this.updatePrice.bind(this)
//     }
//     render(){
//         return (
//             <>
//             <h1>Product:{this.state.product}</h1>
//             <p>price:{this.state.price}</p>
//             <input id="price" type="number" />
//             <button onClick={this.updatePrice}>upadate</button>
//             </>
//         )
//     }

//     updatePrice(){

//         let p = document.getElementById('price').value;
//         console.log(p);
//         this.setState({
//             price: p
//         })

  

//     }
// }

// function App(){
//     // let product = "real me ";
//     let price = 16000

//     let [productname,updatename]=useState("real me prooo")
//     let [productprice,updatprice]=useState(1600)


//    let [product,updateProduct] =  useState({
//         pname:'Real me 200 pro',
//         price:2000
//     })

//     return (
//         <>
//         <h1>product:{product.pname }</h1>
//         <p>price:{product.price}</p>

//         <input id="pname"/>
//         <button onClick={()=>{
//             let pprice = document.getElementById('pname').value;
//             // productname = pname
//             console.log(pprice)
//             updateProduct({
//                 ...product,
//                 price:pprice
//             })

//         }}>update</button>
//         </>
//     )
// }

// function App(){
//     return(
//         <div className="wrapper">
//             <h1>backeground colour</h1>
//             <input type="color" onChange={
//                 (e)=>{
//                     document.body.style.background = e.target.value
//                 }
//             }/>
//         </div>
//     )
// }


// function App(){
//     let [counter,setCounter] = useState(0)
//     let stock = 10;
//     return(
//         <div className="wrapper">
//             <button className="minus" disabled={counter === 0} onClick={()=>{
//                 if(counter>0){
//                     setCounter(counter-1)
//                 }
//             }}>-</button>
//                 <p>{counter}</p>
//             <button className="plus" disabled={counter===stock} onClick={()=>{
//                 if(counter < stock){
//                     setCounter(counter+1)
//                 }
//             }}>+</button>

//         </div>
//     )
// }



// function App(){
//     let [todoinput,updateinput] = useState()

//    let [todolist,updatefunc] =  useState([
//         {
//             id:1,
//             task: "learn react"
//         },
//         {
//             id:2,
//             task: "learn angular"
//         }
//     ])

//     let nextid =3

//     function addNewTodo(){
//         if (todoinput == " "){
//             alert('add some task')
//         }
//         else {
//            let newTodos = [
//                 ...todolist,
//                 {
//                     id:nextid++,
//                     task:todoinput
//                 }
//             ]
//             updatefunc(newTodos)
//             updateinput("")
//         }
//     }

//     function deletetodo(id){
//         let updatedTodos = todolist.filter((todo)=>{
//             return todo.id!=id
//         })

//         updatefunc(updatedTodos)

//     }
//     return(
//         <div className="container mt-5 w-50">
//             <h3 className="text-center">ToDo app using React</h3>
//             <div className="input-group">
//                 <input className="form-control" onChange={(e)=>{
//                     let task = e.target.value
//                     updateinput(task)
//                 }}type="text" value={todoinput}/>
//                 <button onClick={()=>{
//                     addNewTodo()
//                 }}className="btn btn-primary">add</button>
//             </div>
//             <ul className="list-group mt-4">
//                 {
//                     todolist.map((todo)=>{
//                         return(
//                         <li className="list-group-item">
//                             <p>{todo.task}</p>
//                             <button onClick={()=>{
//                                 deletetodo(todo.id)
//                             }}className="btn">❌</button>
//                         </li>
//                         )
//                     })
//                 }
//             </ul>
//         </div>
        
//     )
// }

function App() {


    let [input, setInput] = useState("")

    function handleClick(value){

        setInput(input+value)

    }

    function calculate(){
        let outputval = eval(input)
        setInput(outputval)
    }

    function handleClear(){
        setInput("")

    }

    return(
        <div className="container">
            <h1>Calculator app using react</h1>
            <div className="calculator">
                <input type="text" value={input} className="output" />
                <Keypad handleClick={handleClick} handleCalculate={calculate} handleClear={handleClear}></Keypad>

            </div>
        </div>


    )
}

export default App