import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import "../assets/CssFiles/Menu.css"

export default function Menus() {
  const [menufoods, setmenufoods] = useState([]);
  const [searchfoodinput, Setsearchfoodinput] = useState("")
  const [loadingmenu, Setloadingmenu] = useState(true)
  const [selectedfoodid, Setselectedfoodid] = useState([])
  const [opendpreview, setopendpreview] = useState(false)
  // Default get all foods
  useEffect(() => {
    const getallfoods = async () => {
      try {
        const response = await fetch("https://www.themealdb.com/api/json/v1/1/search.php?f=a")
        const data = await response.json();
        setmenufoods(data.meals);
      } catch (error) {
        console.log("error msg", error)
      } finally {
        Setloadingmenu(false)
      }
    }
    getallfoods();
  }, [])
  // get searched foods
  useEffect(() => {
    const getsearchedallfoods = async () => {
      try {
        const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${searchfoodinput}`)
        const data = await response.json();
        setmenufoods(data.meals);
      } catch (error) {
        console.log("error msg", error)
      } finally {
        Setloadingmenu(false)
      }
    }
    getsearchedallfoods();
  }, [searchfoodinput])
  // checking 
  const allfoods = Array.isArray(menufoods) ? menufoods : []
  if (loadingmenu) return <div className='loading'><h1>Loading....</h1></div>

  // getting details by id to show the preview of foods


  return (
    <div className='containermenu'>
      <div className="toptext_menu">

        <h1>All Menus</h1>
        <div className="search_menu">
          <input type="search" placeholder='Search foods....' value={searchfoodinput} onChange={(e) => {
            Setsearchfoodinput(e.target.value)
          }} />
        </div>
      </div>

      <div className="foodcontainer">
        {allfoods.length === 0 ? (
          <h2>Product not found!</h2>
        ) : (
          allfoods.map((data) => (
            <div className="box" key={data.idMeal}>
              <div className="imgbox">
                <img src={data.strMealThumb} alt={data.strMeal} />
              </div>
              <p>{data.strMeal} <span style={{ color: "red" }}>{data.strYoutube ? "(Video Available)" : ""}</span> </p>
              <button onClick={() => {
                const currentId = allfoods.filter((prev) => prev.idMeal === data.idMeal)
                Setselectedfoodid(currentId)
                setopendpreview(!opendpreview)
                console.log(selectedfoodid)
              }}>View</button>
              <button >Add to Later</button>
            </div>
          ))
        )}
      </div>

      <div className="preview_container" style={opendpreview ? {
        display: "flex"
      } : { display: "none" }
      }>
        <div className="overlay">
          {selectedfoodid.map((data) => (

            <div className="previewbox">
              <button onClick={() => setopendpreview(!opendpreview)} className='closepreview'> <i class="fa-solid fa-xmark"></i></button>
              <div className="imgbox_left">
                <img src={data.strMealThumb} alt={data.strMeal} />
              </div>
              <div className="right_text">
                <h2>{data.strMeal} </h2>
                <p>Instructions:</p>
                <div className="instruction_text">
                  <p>{data.strInstructions}</p>
                </div>
                <button >Add to Later</button>
                <button ><Link to={data.strSource} target='_blank'>View full detail</Link> </button>
                {
                  data.strYoutube ? (
                    <button ><Link to={data.strYoutube} target='_blank'>View on Youtube</Link> </button>
                  ) : (<></>
                  )
                }
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
