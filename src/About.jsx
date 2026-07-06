import React from 'react';
import { useNavigate } from 'react-router-dom';

const About = () => {
  const navigate = useNavigate();
  
  const coreValues = [
    { 
      icon: '🌱', 
      title: '100% Organic Sourcing', 
      desc: 'We partner directly with certified local farms to ensure your food is free from harmful chemicals and pesticides.' 
    },
    { 
      icon: '👨‍🍳', 
      title: 'Chef-Crafted Nutrition', 
      desc: 'Our meals are formulated by top nutritionists and prepared by culinary experts to balance perfect taste and wellness.' 
    },
    { 
      icon: '📦', 
      title: 'Eco-Friendly Packing', 
      desc: 'Sustainability is at our core. All our delivery materials are 100% biodegradable and compostable.' 
    }
  ];

  // Full Executive Roster featuring exactly 9 comprehensive leadership roles
  const leaders = [
    {
      name: 'Sarah Jenkins',
      role: 'CEO & Co-Founder',
      bio: 'Visionary entrepreneur with 10+ years in sustainable agritech and clean food supply chain management.',
      avatarUrl: 'https://media.licdn.com/dms/image/v2/D5603AQGDt8WXqaOAvQ/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1670015705326?e=2147483647&v=beta&t=sgs7DLnW9cRnrPNowlrewCU1nnuKxJLE5s7IbwHh2Jo',
      linkedin: 'https://linkedin.com',
      twitter: 'https://twitter.com'
    },
    {
      name: 'Chef Marcus Vance',
      role: 'Head of Culinary Innovation',
      bio: 'Former Michelin-starred sous chef dedicated to proving that clinical clean eating can taste extraordinary.',
      avatarUrl: 'https://m.media-amazon.com/images/M/MV5BMGVmNWEwODktZTkwNi00MWFhLThiNGMtZjVjMTBkMWQ4NjM2XkEyXkFqcGc@._V1_.jpg',
      linkedin: 'https://linkedin.com',
      twitter: 'https://twitter.com'
    },
    {
      name: 'Dr. Elena Rostova',
      role: 'Chief Nutrition Officer',
      bio: 'Ph.D. in Clinical Dietetics, ensuring every single menu item accurately maps macros and vital micronutrients.',
      avatarUrl: 'https://ncyprus.com.tr/wp-content/themes/ncyprus/assets/team/elena_rostova_v2_1777761250720.png',
      linkedin: 'https://linkedin.com',
      twitter: 'https://twitter.com'
    },
    {
      name: 'David Cho',
      role: 'Chief Sustainability Officer',
      bio: 'Pioneered zero-waste logistics models. Managing our 100% compostable and climate-neutral packaging footprint.',
      avatarUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQL60O52Q3yTr5rq6T0mjpJaODQnjtpVHinmBglk-Sk7A&s',
      linkedin: 'https://linkedin.com',
      twitter: 'https://twitter.com'
    },
    {
      name: 'Amina Patel',
      role: 'Director of Farm Sourcing',
      bio: 'Agronomist establishing reliable fair-trade contracts directly with regional organic family farms.',
      avatarUrl: 'https://secure.b8cdn.com/images/uploads/user_photos/79/28997679_20150524053127.jpg',
      linkedin: 'https://linkedin.com',
      twitter: 'https://twitter.com'
    },
    {
      name: 'Oliver Vance',
      role: 'VP of Member Experience',
      bio: 'Overseeing community feedback loops to ensure tailored menu modifications meet dynamic customer dietary goals.',
      avatarUrl: 'https://www.gpbullhound.com/uploads/2021/10/oliver-connick-gp-bullhound.jpg',
      linkedin: 'https://linkedin.com',
      twitter: 'https://twitter.com'
    },
    {
      name: 'Michael Chang',
      role: 'Chief Technology Officer',
      bio: 'App developer scaling cold-chain routing algorithms and web automation software platforms seamlessly.',
      avatarUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcF0FtPV-LY8pJ92SsNdSLiMEnqr8h2TAmequOdX9BvuUdMCnVZgqDvgbB&s=10',
      linkedin: 'https://linkedin.com',
      twitter: 'https://twitter.com'
    },
    
  ];

  return (
    <div className="about-container">
      {/* Banner Section */}
     
        <div className="about-hero-overlay"></div>
        <div className="story-content">
          <h2>About FreshFoods<br /></h2>
          <p>
            At FreshFoods, we believe that healthy eating shouldn't be a chore. Founded with a vision to merge absolute nutrition with premium taste, we prepare and deliver gourmet, health-focused meals daily.
          </p>
        </div>
      <section className="story-split-section">
        <div className="story-visual">
          <div className="story-bg-shape"></div>
          <img 
            src="https://media.gettyimages.com/id/1477422276/photo/male-chef-plating-food-in-plate-while-working-in-commercial-kitchen.jpg?s=612x612&w=0&k=20&c=BDAYkrQH3uPzvmMOLRMRtlUqECnewmJRUq0lMorKmFY="
            alt="Healthy meal preparation" 
            className="story-img" 
          />
        </div>
        <div className="story-content">
          <h2>How FreshFoods Started</h2>
          <p>
            What began as a tiny kitchen operation experimenting with farm-fresh macro bowls quickly turned into a wellness movement. We noticed a massive gap between quick fast-food options and actual nutritious meals.
          </p>
          <p>
            Today, we handle the chopping, macro-counting, and cooking so you can focus on thriving. No artificial preservatives, no shortcuts—just pure, honest fuel for your lifestyle.
          </p>
          <button className="explore-btn" onClick={() => navigate('/veg')}>
            See Today's Menu
          </button>
        </div>
      </section>
      {/* Core Values Section */}
      <section className="values-section">
        <div className="section-header">
          <h2>Our Core Pillars</h2>
          <p>The uncompromising standards behind every single meal package we ship.</p>
        </div>
        <div className="values-grid">
          {coreValues.map((value, idx) => (
            <div key={idx} className="value-card">
              <div className="value-icon">{value.icon}</div>
              <h3>{value.title}</h3>
              <p>{value.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* COMPREHENSIVE 9-LEADER RENDER MATRIX */}
      <section className="leaders-section">
        <div className="section-header">
          <h2>Meet Our Leaders</h2>
          <p>The driving forces pioneering the future of convenient wellness nutrition.</p>
        </div>
        <div className="leaders-grid">
          {leaders.map((leader, idx) => (
            <div key={idx} className="leader-card">
              <div className="leader-img-wrapper">
                <img 
                  src={leader.avatarUrl} 
                  alt={`${leader.name} - ${leader.role}`} 
                  className="leader-img" 
                />
              </div>
              <div className="leader-info">
                <h3>{leader.name}</h3>
                <h4>{leader.role}</h4>
                <p>{leader.bio}</p>
                <div className="leader-socials">
                  <a href={leader.linkedin} target="_blank" rel="noreferrer" className="social-link linkedin-tag">
                    LinkedIn
                  </a>
                  <span className="social-divider">|</span>
                  <a href={leader.twitter} target="_blank" rel="noreferrer" className="social-link twitter-tag">
                    Twitter
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      
      </div>
    
  );
};
export default About;
