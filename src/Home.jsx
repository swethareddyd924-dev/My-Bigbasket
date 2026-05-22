import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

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

      <section className="stats-section"> 
        <div className="stat-card"><h3>15k+</h3><p>Happy Customers</p></div> 
        <div className="stat-card"><h3>4.9★</h3><p>Top Rated Reviews</p></div> 
        <div className="stat-card"><h3>20+</h3><p>Chef Specialties</p></div> 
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
