"use client";

import { useState ,useEffect} from "react";
import axios from "axios";


const Products = () => {
    const [data,setData]=useState([]);
    const [error,setError]=useState(null);

  useEffect(() => {
    axios.get('https://fakestoreapi.com/products')
   
    .then((response) => {
        setData(response.data);
    })
    .catch((error) => {
        setError(error.message);
    });
  },[]);

  return ( 
  <div> 
  <div className="text-3xl flex justify-center items-center ">Products Page</div>
      <h1 className="text-3xl flex justify-center items-center mt-10">Posts</h1>
     <div className="m-10 flex items-center justifu-center flex-col">{
        error ? (
            <p>Error: {error}</p>
        ) : (
            <ul>
                {data.map((post) => (
                    <li key={post.id}>{post.title}</li>
                ))}
            </ul>
        )}
        </div>
  </div>
  );
};

export default Products;