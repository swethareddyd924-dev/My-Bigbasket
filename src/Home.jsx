import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Veg from './Veg';
import NonVeg from './NonVeg';
import Juice from './Juice';

const Home = () => { 
   
  const navigate = useNavigate(); 
  const [activeFaq, setActiveFaq] = useState(null); 
  const [currentReview, setCurrentReview] = useState(0); 
  
  const features = [ 
    { title: "Fast Delivery", desc: "Hot meals at your door within 30 minutes.", icon: "🚴" }, 
    { title: "Fresh Ingredients", desc: "100% organic and locally sourced daily.", icon: "🥗" }, 
    { title: "Expert Chefs", desc: "Crafted by culinary professionals.", icon: "👨‍🍳" } 
  ]; 
  
  const testimonials = [ 
    { name: "Sarah M.", role: "Fitness Coach", comment: "The nutritional value is perfect. Clean eating made completely effortless!", stars: "⭐⭐⭐⭐⭐" }, 
    { name: "David K.", role: "Software Engineer", comment: "Fast delivery during lunch hours. The ingredients taste super crisp and authentic.", stars: "⭐⭐⭐⭐⭐" }, 
    { name: "Elena R.", role: "Nutritionist", comment: "Consistently balanced macro-nutrients. My absolute go-to choice for healthy eating.", stars: "⭐⭐⭐⭐★" } 
  ]; 
  
  const faqs = [ 
    { q: "How do you source your food items?", a: "We work directly with certified organic local farms to source sustainable, seasonal produce daily." }, 
    { q: "Can I customize the ingredients in my meal box?", a: "Yes! Once you pick an item from our Veg or Non-Veg categories, you can customize components on the product detail panel." }, 
    { q: "Is there a minimum purchase amount for free delivery?", a: "Free delivery applies to all standard multi-meal orders or individual items totaling over $35." } 
  ]; 
  
  const toggleFaq = (index) => { 
    setActiveFaq(activeFaq === index ? null : index); 
  }; 
  const menuItems = [
    { id: 1, title: 'Harvest Protein Bowl', price: '₹349.99', type: 'nonveg', tag: 'Chef Choice', img: 'https://hips.hearstapps.com/hmg-prod/images/harvest-bowls-lead-66b3f14dc7934.jpg?crop=1xw:1xh;center,top&resize=640:*' },
    { id: 2, title: 'Avocado Crunch Salad', price: '₹229.50', type: 'veg', tag: 'Fresh', img: 'https://cdn.loveandlemons.com/wp-content/uploads/opengraph/2024/07/avocado-salad-1.jpg' },
    { id: 3, title: 'Grilled Salmon Rice', price: '₹499.25', type: 'nonveg', tag: 'Popular', img: 'https://www.simplyquinoa.com/wp-content/uploads/2023/04/honey-glazed-salmon-7-500x375.jpg' }
  ];
   const vegItems = [
    { id: 1, name: 'Veg Burger', price: 345, discount: 15, rating: 4.5, imageurl: "/veg/veg burger.jpg", description: 'Crispy vegetable patty with fresh lettuce ' },
    { id: 2, name: 'Shawarma', price: 249, discount: 10, rating: 4.2, imageurl: "/veg/shawarma.jpg", description: 'Grilled vegetable wraps with garlic sauce ' },
    { id: 3, name: 'Pizza', price: 549, discount: 18, rating: 4.8, imageurl: "/veg/vegetarian-pizza.jpg", description: 'Oven-baked crust topped with cheese ' },
    { id: 4, name: 'Vada Pav', price: 229, discount: 5, rating: 4.4, imageurl: "/veg/vada pav.jpg", description: 'Spicy potato fritter stuffed inside a soft bread bun' },
    {id:5, name:'Veg Cheese Balls', price:459, discount:12,rating: 4.6, imageurl:"/veg/veg cheese balls.jpg", description:'Crispy deep-fried golden bites oozing with melted cheese'},
    {id:11, name:'Paneer Tikka', price:500, discount:21, rating: 4.5, imageurl:"/veg/tikka paneer.jpg", description:'Spiced and marinated cottage cheese pieces grilled to perfection'},
  ];
   const nonVegItems = [
    { id: 1, name: 'Fish Fry', price: 220,discount:20, rating: 4.8,imageurl: "/nonveg/fish-fry.jpg", description: 'Crispy fish' },
     { id: 2, name: 'chicken shawarma', price: 320,discount:15, rating: 4.7, imageurl: "/nonveg/chicken-shawarma.jpg", description: 'Deep fried spicy wings' },
    { id: 3, name: 'Chicken Tikka', price: 320,discount:18, rating: 4.6,imageurl: "/nonveg/chicken tikka.jpg", description: 'Deep fried spicy wings' },
     { id: 4, name: 'Cheese Balls', price: 290,discount:16, rating: 4.8,imageurl: "/nonveg/Cheese-Balls.jpg", description: 'Stir fried noodles' },
    { id: 5, name: 'Chicken Nuggets', price: 160,discount:20,rating: 4.4, imageurl:"/nonveg/chicken-nuggets.jpg", description: 'Crispy snacks' },
    { id: 6, name: 'Chicken Biryani', price: 540,discount:35,rating: 4.5, imageurl: "/nonveg/chicken-biriyani.jpg", description: 'Soft rolls' },
    { id: 7, name: 'Chicken-65', price: 200, discount:12,rating: 4.2,imageurl: "/nonveg/chicken 65.jpg", description: 'Spicy starter' },
    { id: 14, name: 'Fish Biryani', price: 580,discount:21.8,rating: 4.7, imageurl: "/nonveg/fish_biryani.jpg", description: 'Garlic butter sauce' },
    { id: 15, name: 'Mutton Briyani', price: 560,discount:25,rating: 4.8, imageurl: "/nonveg/mutton briyani.jpg", description: 'Cashew flavor' },
    { id: 10, name: 'Egg Fry Masala', price: 210,discount:6,rating: 4.6, imageurl: "/nonveg/egg fry masala.jpg", description: 'Stuffed eggs' },
    { id: 11, name: 'Egg Masala', price: 150,discount:9.5,rating: 4.7, imageurl: "/nonveg/Egg masala.jpg", description: 'Tangy sauce' },
   ];
    const juiceItems = [
     { id: 10, name: 'Designated Appletini Mocktail', price: 249,discount:28,rating: 4.6, imageurl: "/juice/Designated Appletini Mocktail.jpg", description: 'Crisp green apple juice shaken with a hint of lemon and simple syrup.' },
    { id: 11, name: 'Green Lemonade', price: 210, discount:12,rating: 4.5,imageurl: "/juice/Green Lemonade.jpg", description: 'Classic zesty lemonade infused with fresh mint and green apple extract.' },
     { id: 12, name: 'Planter Punch', price: 299, discount:10,rating: 4.8,imageurl: "/juice/Planter's Punch.jpg", description: 'A tropical explosion of pineapple, orange, and grenadine over crushed ice.' },
    { id: 13, name: 'Margarita Mocktail', price: 259,discount:12, rating: 4.8,imageurl: "/juice/Margarita Mocktail.jpg", description: 'A tangy blend of lime, agave, and orange juice with a salted rim.' },
    { id: 14, name: 'Virgin Miami Vice', price: 249,discount:14,rating: 4.6, imageurl: "/juice/Virgin Miami Vice.jpg", description: 'A frozen swirl of strawberry daiquiri and creamy piña colada.' },
    { id: 15, name: 'Virgin Mojito', price: 239,discount:18,rating: 4.7, imageurl: "/juice/virgin-mojito.jpg", description: 'Muddled fresh mint and lime slices topped with sparkling club soda.' },
  ];
    
  const categories = [
    {name: nonVegItems[5].name,route: "/nonveg", img: nonVegItems[5].imageurl },
    {name: vegItems[2].name,route: "/veg", img: vegItems[2].imageurl },
     {name: juiceItems[2].name,route: "/veg", img: juiceItems[2].imageurl },
     {name: vegItems[4].name,route: "/veg", img: vegItems[4].imageurl },
     {name: nonVegItems[0].name,route: "/nonveg", img: nonVegItems[0].imageurl },
      {name: juiceItems[4].name,route: "/veg", img: juiceItems[4].imageurl },
     {name: nonVegItems[2].name,route: "/nonveg", img: nonVegItems[2].imageurl },
    {name: nonVegItems[8].name,route: "/nonveg", img: nonVegItems[8].imageurl },
      {name: juiceItems[0].name,route: "/veg", img: juiceItems[0].imageurl },
      {name: nonVegItems[7].name,route: "/nonveg", img: nonVegItems[7].imageurl },
      {name: nonVegItems[1].name,route: "/nonveg", img: nonVegItems[1].imageurl },
       {name: vegItems[5].name,route: "/veg", img: vegItems[5].imageurl },
       {name: nonVegItems[9].name,route: "/nonveg", img: nonVegItems[9].imageurl },
      {name: juiceItems[5].name,route: "/veg", img: juiceItems[5].imageurl },
     {name: vegItems[0].name,route: "/veg", img: vegItems[0].imageurl },
  ];
  

  

  return ( 
    <div className="home-container"> 
      
      <section className="hero-section"> 

        <div className="video-overlay"></div>

        <div className="hero-text"> 
          <span className="badge">✨ Butter Special Choice</span> 
          <h1>Freshness in <br /><span className="highlight-text">every bite</span></h1> 
          <p> 
            Experience premium-quality food prepared fresh daily. 
            Nutritious, delicious, and chef-crafted meals delivered straight to your doorstep. 
          </p> 
          <div className="hero-actions"> 
            <button className="order-btn" onClick={() => navigate('/veg')}>Order Now</button> 
            <button className="secondary-btn" onClick={() => navigate('/nonveg')}>Explore Menu</button> 
          </div> 
        </div> 

        <div className="hero-visual"> 
          <div className="bg-shape"></div> 
          <div className="pulse-ring"></div> 
          <img 
            src="https://static.vecteezy.com/system/resources/thumbnails/049/670/747/small/big-plate-full-of-nutritious-healthy-food-transparent-background-png.png" 
            alt="Main Food Plate" 
            className="main-plate" 
          /> 
        </div> 
      </section>
      
         <section className="categories-menu-section">
      <div className="categories-circle-flex" >
        {categories.map((cat, idx) => (
          <div key={idx} className="category-circle-item">
            <div className="circle-image-wrapper">
              <img src={cat.img} alt={cat.name} className="circle-thumb" />
            </div>
          </div>
        ))}
        
      </div>
    </section>
    
      
      <section className="stats-section"> 
        <div className="stat-card"><h3>15k+</h3><p>Happy Customers</p></div> 
        <div className="stat-card"><h3>4.9★</h3><p>Top Rated Reviews</p></div> 
        <div className="stat-card"><h3>20+</h3><p>Chef Specialties</p></div> 
      </section> 
      <section className="menu-preview-section">
        <div className="section-header">
          <h2>Our Signature Dishes</h2>
          <p>A handpicked selection of our freshest daily specials.</p>
        </div>
        <div className="menu-grid">
          {menuItems.map((item) => (
            <div key={item.id} className="menu-card">
              <span className={`menu-tag ${item.type}`}>{item.tag}</span>
              <div className="menu-img-container">
                <img src={item.img} alt={item.title} />
              </div>
              <div className="menu-info">
                <h3>{item.title}</h3>
                <div className="menu-footer">
                  <span className="price">{item.price}</span>
                  <button 
                    className="add-to-cart-btn" 
                    onClick={() => navigate(`/${item.type}`)}
                  >
                    Order Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="features-section"> 
        <div className="section-header"> 
          <h2>Why Choose FreshFoods?</h2> 
          <p>We serve good food made from clean ingredients to fuel your healthy lifestyle.</p> 
        </div> 
        <div className="features-grid"> 
          {features.map((item, index) => ( 
            <div key={index} className="feature-card"> 
              <div className="feature-icon">{item.icon}</div> 
              <h3>{item.title}</h3> 
              <p>{item.desc}</p> 
            </div> 
          ))} 
        </div> 
      </section> 
      <section className="reviews-section"> 
        <div className="section-header"> 
          <h2>What Our Community Says</h2> 
        </div> 
        <div className="review-carousel-container"> 
          <div className="review-card"> 
            <div className="stars-indicator">{testimonials[currentReview].stars}</div> 
            <p className="review-text-content">"{testimonials[currentReview].comment}"</p> 
            <h4>{testimonials[currentReview].name}</h4> 
            <span>{testimonials[currentReview].role}</span> 
          </div> 
          <div className="carousel-controls"> 
            {testimonials.map((_, idx) => ( 
              <button key={idx} className={`dot-indicator ${currentReview === idx ? 'active-dot' : ''}`} onClick={() => setCurrentReview(idx)} /> 
            ))} 
          </div> 
        </div> 
      </section> 

      <section className="faq-section"> 
        <div className="section-header"> 
          <h2>Frequently Asked Questions</h2> 
          <p>Everything you need to know about our sourcing, delivery processes, and recipes.</p> 
        </div> 
        <div className="faq-accordion-wrapper"> 
          {faqs.map((faq, index) => ( 
            <div key={index} className={`faq-item ${activeFaq === index ? 'faq-open' : ''}`}> 
              <button className="faq-question-btn" onClick={() => toggleFaq(index)}> 
                <span>{faq.q}</span> 
                <span className="faq-icon-indicator">{activeFaq === index ? '−' : '+'}</span> 
              </button> 
              <div className="faq-answer-panel"> 
                <p>{faq.a}</p> 
              </div> 
            </div> 
          ))} 
        </div> 
      </section> 

      <footer className="brand-footer"> 
        <div className="footer-content"> 
          <h3>Connect With Us</h3> 
          <p>Stay updated with recipes, promotions, and daily clean-eating tips.</p> 
          <div className="social-links-grid"> 
            <a><span role="img" aria-label="YouTube">📺</span>YouTube</a> 
            <a><span role="img" aria-label="WhatsApp">💬</span>WhatsApp</a> 
            <a><span role="img" aria-label="Instagram">📸</span>Instagram</a> 
            <a><span role="img" aria-label="Email">✉️</span>Email</a> 
          </div> 
          <div className="footer-credits"> 
            <p>© {new Date().getFullYear()} FreshFoods. All rights reserved.</p> 
            <p className="developer-tag">Designed & Developed by <span className="dev-name">Swetha Reddy</span></p> 
          </div> 
        </div> 
      </footer> 
    </div> 
  );
};

export default Home;
