import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import "../assets/CssFiles/Home.css"
import { useState, useEffect } from 'react'
import bannerImage from "../assets/images/banner-img.jpg"

export default function home() {
    const navigate = useNavigate();
    const [allfoods, setallfoods] = useState([]);
    const [categoryfoods, setcategoryfoods] = useState([])
    const [selectedfoodid, Setselectedfoodid] = useState([])
    const [opendpreview, setopendpreview] = useState(false)
    const [loading, setloading] = useState(true);
    useEffect(() => {
        const getfoods = async () => {
            try {
                const response = await fetch("https://www.themealdb.com/api/json/v1/1/search.php?f=a");
                const data = await response.json();
                setallfoods(data.meals);
            } catch (error) {
                console.log(error);
            } finally {
                setloading(false);
            }
        }
        getfoods();
    }, [])


    useEffect(() => {
        const getcategoryfoods = async () => {
            try {
                const response = await fetch("https://www.themealdb.com/api/json/v1/1/categories.php");
                const data = await response.json();
                setcategoryfoods(data.categories);
            } catch (error) {
                console.log(error);
            }
        }
        getcategoryfoods();
    }, [])
    const limitedfoods = allfoods.splice(0, 12)
    if (loading) return <div className="loading"><h1 >Loading...</h1></div>
    return (
        <div>
            <div className="homecontainer">
                <div className="leftcontent">
                    <h1>Delicious <span style={{ color: "rgba(214, 48, 49,1.0)" }}>Fast Food</span> for Every Moment</h1>
                    <p>Experience bold flavors crafted from premium ingredients. From crispy burgers to gourmet pizzas - every bite is an adventure worth savoring.</p>
                    <button><i className="fa-solid fa-utensils"></i>Explore Menus</button>
                    <button><i className="fa-solid fa-image"></i>Watch food</button>
                </div>
                <div className="right_image">
                    <img src={bannerImage} alt="banner image" />
                    <div className="textanim">
                        <h2><i class="fa-solid fa-fire"></i>Hot Deal</h2>
                    </div>
                </div>

            </div>

            {/* Brows by category */}
            <div className="category">
                <div className="toptextcategory">
                    <h1>Browse by <span>Category</span></h1>
                    <p>From sizzling burgers to exotic world cuisines - find your favourite in our menu</p>
                    <div className="categorybox">
                        {
                            categoryfoods.map(food => (
                                <div className="catbox" key={food.idCategory}>
                                    <div className="catimgbox">
                                        <img src={food.strCategoryThumb} alt={food.strCategory} />
                                    </div>
                                    <p>{food.strCategory}</p>
                                </div>
                            ))
                        }
                    </div>
                </div>
            </div>
            {/* explore foods */}
            <div className="explorfood">
                <div className="toptextfood">

                    <h1>"Explore Famous Foods"</h1>
                    <p>Discover our most popular dishes and satisfy your cravings with these delicious options.</p>
                </div>
                <div className="foodcontainer">
                    {
                        limitedfoods.map(food => (
                            <div className="box" key={food.idMeal}>
                                <div className="imgbox">
                                    <img src={food.strMealThumb} alt={food.strMeal} />
                                </div>
                                <p>{food.strMeal}</p>
                                <button onClick={() => {
                                    const currentid = limitedfoods.filter((prev) => prev.idMeal == food.idMeal)
                                    Setselectedfoodid(currentid)
                                    setopendpreview(!opendpreview)
                                }}>View</button>
                                <button >Add to Later</button>
                            </div>
                        ))
                    }
                </div>
                <div className="bottombtn">
                    <button className='explore_bottombtn' onClick={() => navigate('/menus')}>View More Foods</button>
                </div>
            </div>

            <div className="preview_container" style={opendpreview ? {
                display: "flex"
            } : { display: "none" }
            }>
                <div className="overlay">
                    {selectedfoodid.map((data) => (

                        <div className="previewbox" key={data.idMeal}>
                            <button onClick={() => setopendpreview(!opendpreview)} className='closepreview'> <i class="fa-solid fa-xmark"></i></button>
                            <div className="imgbox_left">
                                <img src={data.strMealThumb} alt={data.strMeal} />
                            </div>
                            <div className="right_text">
                                <h2>{data.strMeal}</h2>
                                <p>Instructions:</p>
                                <div className="instruction_text">
                                    <p>{data.strInstructions}</p>
                                </div>
                                <button >Add to later</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}   
