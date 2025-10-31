import React from 'react';
import ReactDOM from 'react-dom';
import {Add,Sub,Div,Mult} from "./App"

ReactDOM.render(
  <div>
    <ul>
      <li>Sum of two no is {Add(40, 3)}</li>
      <li>Sub of two no is {Sub(30, 3)}</li>
      <li>Div of two no is {Div(10, 3)}</li>
      <li>Mult of two no is {Mult(10, 3)}</li>
    </ul>
  </div>
  , document.getElementById("root")
)