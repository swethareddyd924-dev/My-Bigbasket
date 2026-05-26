import { useState } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "./cartSlice";
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
function Juice() {
  const juiceItems = [
    { id: 1, name: 'Orange Juice', price: 120,discount:10, rating: 4.3, imageurl: "/juice/Orange Juice.jpg", description: 'Freshly squeezed oranges' },
    { id: 2, name: 'Apple Juice', price: 150, discount:12,rating: 4.5,imageurl: "/juice/Apple Juice.jpg", description: 'Pure red apple extract' },
    { id: 3, name: 'Mango Juice', price: 180, discount:10.99,rating: 4.6,imageurl: "/juice/Mango Juice.jpg", description: 'Creamy king of fruits' },
    { id: 4, name: 'Watermelon Juice', price: 99, discount:20,rating: 4.3,imageurl: "/juice/Watermelon Juice.jpg", description: 'Refreshing summer cooler' },
    { id: 5, name: 'Pineapple Juice', price: 130,discount:13.09,rating: 4.1, imageurl: "/juice/Pineapple Juice.jpg", description: 'Tangy and tropical' },
    { id: 6, name: 'Lemonade', price: 60, discount:20,rating: 4.4,imageurl: "/juice/Lemonade.jpg", description: 'Classic zesty lemon water' },
    { id: 7, name: 'Pomegranate Juice', price: 190,discount:13,rating: 4.3, imageurl: "/juice/Pomegranate-Juice.jpg", description: 'Healthy antioxidant rich' },
    { id: 8, name: 'Grape Juice', price: 140,discount:19.02, rating: 4.1,imageurl: "/juice/grape-juice.jpg", description: 'Sweet black grape juice' },
    { id: 9, name: 'Citrus Fizz cocktail', price: 220,discount:16,rating: 4.5, imageurl: "/juice/Citrus Fizz cocktail.jpg", description: 'A refreshing sparkle of orange, lemon, and lime topped with soda.' },
    { id: 10, name: 'Designated Appletini Mocktail', price: 249,discount:28,rating: 4.6, imageurl: "/juice/Designated Appletini Mocktail.jpg", description: 'Crisp green apple juice shaken with a hint of lemon and simple syrup.' },
    { id: 11, name: 'Green Lemonade', price: 210, discount:12,rating: 4.5,imageurl: "/juice/Green Lemonade.jpg", description: 'Classic zesty lemonade infused with fresh mint and green apple extract.' },
     { id: 12, name: 'Planter Punch', price: 299, discount:10,rating: 4.8,imageurl: "/juice/Planter's Punch.jpg", description: 'A tropical explosion of pineapple, orange, and grenadine over crushed ice.' },
    { id: 13, name: 'Margarita Mocktail', price: 259,discount:12, rating: 4.8,imageurl: "/juice/Margarita Mocktail.jpg", description: 'A tangy blend of lime, agave, and orange juice with a salted rim.' },
    { id: 14, name: 'Virgin Miami Vice', price: 249,discount:14,rating: 4.6, imageurl: "/juice/Virgin Miami Vice.jpg", description: 'A frozen swirl of strawberry daiquiri and creamy piña colada.' },
    { id: 15, name: 'Virgin Mojito', price: 239,discount:18,rating: 4.7, imageurl: "/juice/virgin-mojito.jpg", description: 'Muddled fresh mint and lime slices topped with sparkling club soda.' },
  ];

  const itemsPerPage = 6;
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(juiceItems.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const selectedItems = juiceItems.slice(startIndex, startIndex + itemsPerPage);
  let dispatch = useDispatch();
  return (
    <>
      <h1 className="menu-heading juice-type">Fresh Juices & Mocktail </h1>

      <div className="grid">
  {selectedItems.map((item) => (
    <div className="card" key={item.id}>
      
      <div className="image-container">
        <img src={item.imageurl} alt={item.name} />
        {item.discount > 0 && (
          <span className="discount-badge">{item.discount}% OFF</span>
        )}
        <span className="juice-badge">
            <span className="juice-dot"></span>
          </span>
      </div>
            <h3>{item.name}</h3>
             <div className="rating-container" >
                  <span className="stars" >
                   <span className="filled" >{"★".repeat(Math.floor(item.rating))} </span>
                    <span className="filled" >{"☆".repeat(5 - Math.floor(item.rating))}</span>
                  </span>
                  <span className="rating-value" >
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
  );
};

export default Juice;
