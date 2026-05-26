import { useState } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "./cartSlice";
import { createSlice } from "@reduxjs/toolkit";

import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function Veg() {
  
  const vegItems = [
  {id:1, name:'Veg Burger', price:345, discount:15, rating: 4.5, imageurl:"/veg/veg burger.jpg", description:'Crispy vegetable patty with fresh lettuce '},
  {id:2, name:'Shawarma', price:249, discount:10,rating: 4.2, imageurl:"/veg/shawarma.jpg", description:'Grilled vegetable wraps with garlic sauce '},
  {id:3, name:'Pizza', price:549, discount:18, rating: 4.8,imageurl:"/veg/vegetarian-pizza.jpg", description:'Oven-baked crust topped with cheese '},
  {id:4, name:'Vada Pav', price:229, discount:5, rating: 4.4, imageurl:"/veg/vada pav.jpg", description:'Spicy potato fritter stuffed inside a soft bread bun'},
  {id:5, name:'Veg Cheese Balls', price:459, discount:12,rating: 4.6, imageurl:"/veg/veg cheese balls.jpg", description:'Crispy deep-fried golden bites oozing with melted cheese'},
  {id:6, name:'veg Manchurian', price:350, discount:20,rating: 4.3, imageurl:"/veg/veg manchurian.jpg", description:'Deep-fried vegetable dumplings tossed in spicy Chinese sauce'},
  {id:7, name:'Veg Thali', price:220, discount:18, rating: 4.7, imageurl:"/veg/veg thali.jpg", description:'A complete platter with curries, dal, rice, and bread'},
  {id:8, name:'Veg Biryani', price:560, discount:25, rating: 4.9, imageurl:"/veg/Vegetable-Dum-Biryani.jpg", description:'Aromatic long-grain basmati rice cooked with mixed vegetables and spices'},
  {id:9, name:'Paneer Butter Masala', discount:15, price:299, rating: 4.6, imageurl:"/veg/paneer-butter-masala.jpg", description:'Cottage cheese cubes in a rich, creamy, and buttery tomato gravy'},
  {id:10, name:'Palak Paneer', price:450, discount:19, rating: 4.4, imageurl:"/veg/paneer-butter-masala.jpg", description:'Soft paneer cubes cooked in a vibrant, spiced spinach gravy'},
  {id:11, name:'Paneer Tikka', price:500, discount:21, rating: 4.5, imageurl:"/veg/tikka paneer.jpg", description:'Spiced and marinated cottage cheese pieces grilled to perfection'},
  {id:12, name:'Palak Paneer', price:350, discount:19,rating: 4.3, imageurl:"/veg/palak-paneer.jpg", description:'Fresh cottage cheese cubes in a thick, healthy spinach puree'},
  {id:13, name:'mushroom Masala', price:320, discount:12, rating: 4.6, imageurl:"/veg/mushroom-masala.jpg", description:'Fresh button mushrooms simmered in a spicy, flavorful onion-tomato gravy'},
  {id:14, name:'Jeera Rice', price:220, discount:6, rating: 4.8, imageurl:"/veg/jeera rice.jpg", description:'Fluffy basmati rice tempered with aromatic cumin seeds and ghee'},
  {id:15, name:'Veg Pulao', price:480, discount:15, rating: 4.4, imageurl:"/veg/fragrant-veg-pulao.jpg", description:'Fragrant one-pot rice dish cooked with mild spices and garden veggies'},
  {id:16, name:'Aloo Gobhi', price:240, discount:15, rating: 4.3, imageurl:"/veg/aloo-gobhi.jpg", description:'Classic dry dish made with potatoes, cauliflower florets, and Indian spices'},
  {id:17, name:'Aloo chaat', price:200, discount:10, rating: 4.1, imageurl:"/veg/aloo chaat.jpg", description:'Tangy and spicy street snack made with fried potato cubes and chutneys'}
];

  const itemsPerPage = 6;
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(vegItems.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const selectedItems = vegItems.slice(startIndex, startIndex + itemsPerPage);
  let dispatch=useDispatch();
  return (
    <>
    <h1 className="menu-heading veg-type">Vegetarian Menu</h1>

     <div className="grid">
        {selectedItems.map((item) => (
          <div className="card" key={item.id}>
            <div className="image-container">
              <img src={item.imageurl} alt={item.name} />
      
              {item.discount > 0 && (
                <span className="discount-badge">{item.discount}% OFF</span>
              )}
              <div>
             <span className="veg-badge">
          <span className="veg-dot"></span>
        </span>
        </div>
            </div>

            <h3>{item.name}</h3>
            <div className="rating-container" >
                  <span className="stars" >
                   <span className="filled" >{"★".repeat(Math.floor(item.rating))} </span>
                    <span className="filled" >{"☆".repeat(5 - Math.floor(item.rating))}</span>
                  </span>
                  <span className="rating-value">
                    ({item.rating})
                  </span>
                </div>
           <p className="price"><span className="amount">₹{item.price}</span></p>
            <p>{item.description}</p>
              <button onClick={() => {dispatch(addToCart(item));toast.success(`${item.name} added to cart!`);}}>Add to Cart</button>

          </div>
        ))}
      </div>
      <div className="pagination">
        <button
          onClick={() => setCurrentPage(currentPage - 1)}
          disabled={currentPage === 1}
        >
          Prev
        </button>
        {Array.from({ length: totalPages }, (_, index) => (
          <button
            key={index}
            onClick={() => setCurrentPage(index + 1)}
            className={currentPage === index + 1 ? "active-btn" : ""}
          >
            {index + 1}
          </button>
        ))}
        <button
          onClick={() => setCurrentPage(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>
    </>
  )
};

export default Veg;