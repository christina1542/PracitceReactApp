import logo from './logo.svg';
import './App.css';
// import BookList from './BookList';
// import BookList2 from './BookList2';
// import BookList3 from './BookList3';
// import UseStateData from './UseState/UseStateData';
// import { UseStateData1 } from './UseState/UseStateData1';
// import UseStateData2 from './UseState/UseStateData2';
// import UseStateArrayofObject from './UseStateArrayofObject';
// import { UseEffectData } from './UseEffect/UseEffectData';
// import UseEffectGitHubData from './UseEffect/UseEffectGitHubData';
// import ControlInputForm from './Forms/ControlInputForm';
// import MultiInputForm from './Forms/MultiInputForm';
// import UseREFDemo from './UseREFHook/UseREFDemo';
// import PropDrillingDemo from './PropDrilling/PropDrillingDemo';
// import UseContextDemo from './PropDrilling/UseContextDemo';
// import ReducerCounter from './Reducer/ReducerCounter';
import { BrowserRouter } from 'react-router-dom';
import { Routes } from 'react-router-dom';
import { Route } from 'react-router-dom';
import Main from './Routing/Main'
import Home from './Routing/Home';
import About from './Routing/About';
import Products from './Routing/Products';
import { SingleProduct } from './Routing/SingleProduct';
import AllProduct from './ShopingCart/AllProduct';
import { useState } from 'react';
import Cart from './ShopingCart/Cart';

function App() {
  var[Cart,setCart]=useState([])
  return (
    <BrowserRouter>
     <Routes >
      {/* <Route path='/' element={<h1> This is main component</h1>}/>
       <Route path='/home' element={<h1> This is home component</h1>}/>
        <Route path='/about' element={<h1> This is about component</h1>}/> */}
        <Route path='/' element={<Main/>}/>
        <Route path='/home' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/products' element={<Products/>}/>
        <Route path='/products/:productId' element={<SingleProduct></SingleProduct>}/>
        <Route path='/allproducts' element={<AllProduct Cart={Cart} setCart={setCart}></AllProduct>}></Route>
        <Route path='/Cart' element={<Cart Cart={Cart} setCart={setCart}></Cart>}></Route>

      
    </Routes>
    </BrowserRouter>
   
    // <div className="App">
    //   <header className="App-header">
    //     <img src={logo} className="App-logo" alt="logo" />
    //     <p>
    //       Edit <code>src/App.js</code> and save to reload.
    //     </p>
    //     <a
    //       className="App-link"
    //       href="https://reactjs.org"
    //       target="_blank"
    //       rel="noopener noreferrer"
    //     >
    //       Learn React
    //     </a>
//   //   //   </header>
//   //   // </div>
      //  <BookList></BookList>
      // <BookList2></BookList2>
      // <BookList3></BookList3>
      // <UseStateData></UseStateData>
      // <UseStateData1></UseStateData1>
      // <UseStateData2></UseStateData2>
      // <UseStateArrayofObject></UseStateArrayofObject>
      // <UseEffectData></UseEffectData>   
      // <UseEffectGitHubData></UseEffectGitHubData>   
      // <ControlInputForm></ControlInputForm>
      // <MultiInputForm></MultiInputForm>
      // <UseREFDemo></UseREFDemo>
      // <PropDrillingDemo></PropDrillingDemo>
      // <UseContextDemo></UseContextDemo>
      // <ReducerCounter></ReducerCounter>
 );
 }

export default App;
