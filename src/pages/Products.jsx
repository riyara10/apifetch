import Cards from '../components/Cards'
import React,{useEffect, useState} from 'react'
function Products() {

    //1.Define URL
    const baseurl="https://dummyjson.com/products"
//creating a STATE for holding product details
const[items,setItems]=useState([])
    //2.Define functio foe API fetching
    const productFetching=async()=>{
try{
const response=await fetch(baseurl)
console.log(response);
const arrayData=await response.json()
console.log(arrayData.products);//array of objects
setItems(arrayData.products)
}
catch(err){
console.log("Error: "+err);

}
    }
//3.Handling the side effect-Function call
    useEffect(()=>{productFetching()},[])
    console.log(items);
    
  return (
    <div>

<Cards products={items}/>
    </div>
  )
}

export default Products