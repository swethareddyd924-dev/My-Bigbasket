import { useState } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "./cartSlice";
import { createSlice } from "@reduxjs/toolkit";
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
function NonVeg() {
  const nonVegItems = [
    { id: 1, name: 'Fish Fry', price: 220,discount:20, rating: 4.8,imageurl: "/nonveg/fish-fry.jpg", description: 'Crispy fish' },
     { id: 2, name: 'chicken shawarma', price: 320,discount:15, rating: 4.7, imageurl: "/nonveg/chicken-shawarma.jpg", description: 'Deep fried spicy wings' },
    { id: 3, name: 'Chicken Tikka', price: 320,discount:18, rating: 4.6,imageurl: "/nonveg/chicken tikka.jpg", description: 'Deep fried spicy wings' },
    { id: 4, name: 'Cheese Balls', price: 290,discount:16, rating: 4.8,imageurl: "/nonveg/Cheese-Balls.jpg", description: 'Stir fried noodles' },
    { id: 5, name: 'Chicken Nuggets', price: 160,discount:20,rating: 4.4, imageurl:"/nonveg/chicken-nuggets.jpg", description: 'Crispy snacks' },
    { id: 6, name: 'Chicken Biryani', price: 540,discount:35,rating: 4.5, imageurl: "/nonveg/chicken-biriyani.jpg", description: 'Soft rolls' },
    { id: 7, name: 'Chicken-65', price: 200, discount:12,rating: 4.2,imageurl: "/nonveg/chicken 65.jpg", description: 'Spicy starter' },
    { id: 8, name: 'Egg Biryani', price: 310, discount:10,rating: 4.3,imageurl: "/nonveg/Egg biryani.jpg", description: 'Spicy chilli sauce' },
    { id: 9, name: 'Egg Curry', price: 230,discount:5,rating: 4.2, imageurl: "/nonveg/egg curry.jpg", description: 'Chinese style' },
    { id: 10, name: 'Egg Fry Masala', price: 210,discount:6,rating: 4.6, imageurl: "/nonveg/egg fry masala.jpg", description: 'Stuffed eggs' },
    { id: 11, name: 'Egg Masala', price: 150,discount:9.5,rating: 4.7, imageurl: "/nonveg/Egg masala.jpg", description: 'Tangy sauce' },
    { id: 12, name: 'Chicken Lollipop', price: 350,discount:19.5, rating: 4.5,imageurl: "/nonveg/chicken lollipop.jpg", description: 'Aromatic rice cooked with spicy chicken' },
    { id: 13, name: 'Fish Fry', price: 220,discount:20, rating: 4.8,imageurl: "/nonveg/fish-fry.jpg", description: 'Crispy fish' },
    { id: 14, name: 'Fish Biryani', price: 580,discount:21.8,rating: 4.7, imageurl: "/nonveg/fish_biryani.jpg", description: 'Garlic butter sauce' },
    { id: 15, name: 'Mutton Briyani', price: 560,discount:25,rating: 4.8, imageurl: "/nonveg/mutton briyani.jpg", description: 'Cashew flavor' },
    { id: 16, name: 'Mutton Curry', price: 350,discount:12.06,rating: 4.7, imageurl: "/nonveg/mutton curry.jpg", description: 'Spicy fry' },
    { id: 17, name: 'Prawns Curry', price: 320,discount:10.99,rating: 4.4, imageurl: "/nonveg/Prawn-Curry.jpg", description: 'Prawn curry' }
  ];

  const itemsPerPage = 6;
  const [currentPage, setCurrentPage] = useState(1);
  const dispatch = useDispatch();

  const totalPages = Math.ceil(nonVegItems.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const selectedItems = nonVegItems.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="container">
      <h1 className="menu-heading non-veg-type">Non-Vegetarian Menu</h1>

      <div className="grid">
  {selectedItems.map((item) => (
    <div className="card nonveg" key={item.id}>
      
      
      <div className="image-container">
        <img src={item.imageurl} alt={item.name} />
        
       
        {item.discount > 0 && (
          <span className="discount-badge">{item.discount}% OFF</span>
        )}
        <span className="nonveg-badge">
            <span className="nonveg-dot"></span>
          </span>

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
    </div>
  );
}

export default NonVeg;
