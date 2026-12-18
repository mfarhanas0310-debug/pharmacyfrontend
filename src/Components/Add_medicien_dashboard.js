
import React, { useState } from "react";
import "./App.css";
import { Link } from "react-router";
import axios from "axios";

function Add_medicien_dashboard() {

  const [medicines, setMedicines] = useState([
   
  ]);



  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  const medicinesPerPage = 5;

  // INPUT CHANGE

 const handleSubmit = (e) => {
  e.preventDefault();

  axios.post("http://localhost:3050/add_medicien", {
    name,
    price,
    description
  })
.then((res) => {
  alert(res.data.message);
})
.catch((error) => {
  console.log(error.response?.data || error.message);
  alert("Medicine add nahi hui");
});
};

  // IMAGE UPLOAD

  const [name , setname] = useState("")
  const [price , setprice] = useState("")
  const [description , setdescription] = useState("")

  // ADD OR UPDATE MEDICINE
 const handleChange = (e)=>{
    if(e.target.name == "name"){
      setname(e.target.value)
    }
    
    if(e.target.name == "price"){
      setprice(e.target.value)
    }
    if(e.target.name == "description"){
      setdescription(e.target.value)
    }
    
  }
 
  // EDIT MEDICINE



  // SEARCH MEDICINE

  const filteredMedicines = medicines.filter((medicine) =>
    medicine.name.toLowerCase().includes(search.toLowerCase()) ||
    medicine.category.toLowerCase().includes(search.toLowerCase())
  );

  // PAGINATION

  const totalPages = Math.ceil(
    filteredMedicines.length / medicinesPerPage
  );

  const startIndex = (currentPage - 1) * medicinesPerPage;

  const currentMedicines = filteredMedicines.slice(
    startIndex,
    startIndex + medicinesPerPage
  );

  return (

    <div className="medicine-dashboard">

      {/* SIDEBAR */}

      <aside className="medicine-sidebar">

        <div className="medicine-logo">

          <div className="medicine-logo-icon">
            💊<span>+</span>
          </div>

          <h2>MedCare</h2>
          <p>Pharmacy</p>

        </div>


        {/* NAVIGATION */}

        <nav className="medicine-nav">

          <Link to="/addmediciendashboard" className="medicine-nav-link active">
            <span>⊕</span>
            Add Medicines
          </Link>

          <Link to="/viewmediciendashboard" className="medicine-nav-link">
            <span>💊</span>
            View Medicines
          </Link>

          <Link to="/viewordersdashboard" className="medicine-nav-link">
            <span>🛒</span>
            View Orders
          </Link>

          <Link to="/viewcomplaindashboard" className="medicine-nav-link">
            <span>💬</span>
            View Complaints
          </Link>

        </nav>


        {/* SIDEBAR PROMO */}

        <div className="medicine-sidebar-promo">

          <div className="medicine-promo-image">
            💊 🧴
          </div>

          <h3>Better Care</h3>
          <p>Healthier Tomorrow</p>

        </div>


        {/* LOGOUT */}

        <a href="/login" className="medicine-logout">
          <span>⇥</span>
          Logout
        </a>

      </aside>


      {/* MAIN CONTENT */}

      <main className="medicine-main">


        {/* HEADER */}

        <header className="medicine-header">

          <div className="medicine-top-search">

            <span>⌕</span>

            <input
              type="text"
              placeholder="Search medicines, orders..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
            />

          </div>


          <div className="medicine-header-right">

            <div className="medicine-notification">
              🔔
              <span>3</span>
            </div>

            <div className="medicine-user">

              <div className="medicine-avatar">D</div>

              <span>Doctor</span>
              <span>⌄</span>

            </div>

          </div>

        </header>


        {/* HERO BANNER */}

        <section className="medicine-hero">

          <div className="medicine-hero-icon">
            💊
          </div>

          <div className="medicine-hero-text">

            <h1>Add Medicine</h1>

            <p>
              Add new medicine to the pharmacy stock
            </p>

          </div>


          <div className="medicine-hero-right">

            <h2>
              Healthy Community
              <br />
              <span>Our Mission</span>
            </h2>

            <p>Quality Medicines. Better Health.</p>

            <div className="medicine-hero-pills">
              💊 💊 🌿
            </div>

          </div>

        </section>


        {/* CONTENT AREA */}

        <section className="medicine-content">


          {/* MEDICINE FORM */}

          <div className="medicine-form-card">

            <div className="medicine-form-heading">

              <span>⊕</span>
              Medicine Form

            </div>


            <form onSubmit={handleSubmit} className="medicine-form">


              {/* MEDICINE NAME */}

              <label>
                Medicine Name <span>*</span>
              </label>

              <div className="medicine-input-box">

                <span>💊</span>

                <input
                  type="text"
                  name="name"
                  placeholder="Enter medicine name"
                  value={name}
                  onChange={handleChange}
                  required
                />

              </div>


              {/* CATEGORY */}

             


              {/* PRICE */}

              <label>
                Price (Rs.) <span>*</span>
              </label>

              <div className="medicine-input-box">

                <span>💵</span>

                <input
                  type="number"
                  name="price"
                  placeholder="Enter price"
                  value={price}
                  onChange={handleChange}
                  min="0.01"
                  required
                />

              </div>


              {/* STOCK */}

              


              {/* DESCRIPTION */}

              <label>Description</label>

              <div className="medicine-input-box medicine-description">

                <span>▤</span>

                <textarea
                  name="description"
                  placeholder="Enter medicine description..."
                  value={description}
                  onChange={handleChange}
                />

              </div>


              {/* SUBMIT BUTTON */}

              <button
                type="submit"
                className="medicine-submit-button"
              >

                <span>{editId !== null ? "✓" : "+"}</span>

                {editId !== null ? "Update Medicine" : "Add Medicine"}

              </button>


              

            </form>

          </div>


          {/* MEDICINES LIST */}

         

        </section>


        {/* BOTTOM BANNER */}

        <section className="medicine-bottom-banner">

          <div className="medicine-bottom-icon">
            ✓
          </div>

          <div>

            <h2>Trusted Pharmacy for a Healthier Life</h2>

            <p>
              Quality Medicines &nbsp; | &nbsp;
              Affordable Prices &nbsp; | &nbsp;
              Fast & Reliable Service
            </p>

          </div>

          <div className="medicine-bottom-pills">
            💊 🌿 💊
          </div>

        </section>

      </main>

    </div>

  );

}

export default Add_medicien_dashboard;
