// import React from "react";

// import ReactDOM from "react-dom/client";


// let h1 = React.createElement('h1',{},'this is h1 tag');

// let root = ReactDOM.createRoot(document.getElementById('root'));

// root.render(h1)

import React from "react";
import ReactDOM from 'react-dom/client';

import y,{person} from './App'

import A from './App'

let root = ReactDOM.createRoot(document.getElementById('root'));
// let menu = <ul>
//     <li className="text">HOME</li>
//     <li>aboutUS</li>
// </ul>

// function Menu(){
//     console.log(person)

//     console.log(y)
//     return( <div>
//             <p>this is para1</p>
//             <p>this is para2</p>
//         </div>)
// }
// 


// function Header(){
//     let menus = ['Home','About Us','Contact Us']
//     return (<header>
//     <ul>
//     <li>{menus[0]}</li>
//     <li>{menus[1]}</li>
//     <li>{menus[2]} Us</li>
//     </ul>

// </header>)
// }

// class Menu extends React.Component{
//     render (){
//         let menus = ['Home','About Us','Contact Us']
//          return (<header>
//     <ul>
//      <li>{menus[0]}</li>
//      <li>{menus[1]}</li>
//      <li>{menus[2]} Us</li>     </ul>

//  </header>)

//     }
// }
root.render(<A name='xyz'>This is component</A>)