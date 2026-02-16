import React, { useRef, useState } from "react";
import "./App.css";
import logo from "./assets/logo.png";
import img1 from "./assets/img1.png";
import img2 from "./assets/img2.png";

function App() {
  const [showProducts, setShowProducts] = useState(false);
  const [roomCount, setRoomCount] = useState(0);
  const [rooms, setRooms] = useState({});
  const popularRef = useRef(null);

  const plus = (id) => {
    setRooms((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
    setRoomCount((prev) => prev + 1);
  };

  const minus = (id) => {
    setRoomCount((prev) => prev - (rooms[id] || 0));
    setRooms((prev) => ({
      ...prev,
      [id]: 0,
    }));
  };

  const houseData = [
    {
      section: "The Best Cities",
      houses: [
        { id: 1, city: "San Francisco, California", size: "3,500 sq ft", price: "$2,500,000", img: img1 },
        { id: 2, city: "Beverly Hills, California", size: "1,500 sq ft", price: "$850,000", img: img2 },
        { id: 3, city: "Palo Alto, California", size: "4,000 sq ft", price: "$3,700,000", img: img1 },
      ]
    },
    {
      section: "California houses",
      houses: [
        { id: 4, city: "San Francisco, California", size: "3,500 sq ft", price: "$2,500,000", img: img1 },
        { id: 5, city: "Beverly Hills, California", size: "1,500 sq ft", price: "$850,000", img: img2 },
        { id: 6, city: "Palo Alto, California", size: "4,000 sq ft", price: "$3,700,000", img: img1 },
      ]
    },
    {
      section: "Miami houses",
      houses: [
        { id: 7, city: "San Francisco, California", size: "3,500 sq ft", price: "$2,500,000", img: img1 },
        { id: 8, city: "Beverly Hills, California", size: "1,500 sq ft", price: "$850,000", img: img2 },
        { id: 9, city: "Palo Alto, California", size: "4,000 sq ft", price: "$3,700,000", img: img1 },
        { id: 10, city: "Beverly Aktu Miami", size: "1222 sq ft", price: "$2,100,000", img: img1 }
      ]
    },
  ];

  return (
    <div className="container">
      
      <header className="navbar">
        <img src={logo} alt="logo" className="logo" />

        <ul className="nav-links">
          <li
            style={{ cursor: "pointer" }}
            onClick={() => {
              setShowProducts(false);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            Home
          </li>

          <li
            style={{ cursor: "pointer" }}
            onClick={() => {
              setShowProducts(true);
              popularRef.current.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Products
          </li>

          <li>Agents</li>
          <li>Contact</li>
        </ul>

        <div className="cart">
          🏠 Rooms: <b>{roomCount}</b>
        </div>
      </header>

      <section className="hero">
        <div className="hero-left">
          <h1>
            Find Your <br /> Dream Home
          </h1>
          <p>
            Explore our curated selection of exquisite properties designed
            to your unique dream home vision.
          </p>
          <button className="btn-dark">Explore</button>
        </div>
        <div className="hero-right">
          <img src={img1} alt="house" />
        </div>
      </section>

      <div className="search-box">
        <select><option>Location</option></select>
        <select><option>Type</option></select>
        <select><option>Price Range</option></select>
        <button className="btn-dark">Search</button>
      </div>

      <section className="about">
        <div className="about-left">
          <img src={img2} alt="house2" />
        </div>
        <div className="about-right">
          <h2>We Help You To Find Your Dream Home</h2>
          <p>
            From cozy cottages to luxurious estates, our dedicated team
            guides you through every step of the journey.
          </p>

          <div className="stats">
            <div>
              <h3>8K+</h3>
              <p>Houses Available</p>
            </div>
            <div>
              <h3>6K+</h3>
              <p>Houses Sold</p>
            </div>
            <div>
              <h3>2K+</h3>
              <p>Trusted Agents</p>
            </div>
          </div>
        </div>
      </section>

      {showProducts && (
        <div ref={popularRef}>
          {houseData.map((section) => (
            <div key={section.section} className="house-section">
              <h2>{section.section}</h2>
              <div className="popular-cards">
                {section.houses.map((house) => (
                  <div className="res-card" key={house.id}>
                    <img src={house.img} alt={house.city} />
                    <div className="res-info">
                      <h4>{house.city}</h4>
                      <p>
                        {rooms[house.id] || 0} Rooms | {house.size}
                      </p>
                      <p>{house.price}</p>

                      <button onClick={() => plus(house.id)}>
                        Add Room
                      </button>

                      <button onClick={() => minus(house.id)}>
                        Reset
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}

export default App;
