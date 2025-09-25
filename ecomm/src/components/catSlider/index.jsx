import React, { useState } from 'react'
import "./style.css"
import Slider from "react-slick";


const CatSlider = () => {

  const [itemBg, setItemBg] = useState([
    "#fff9cc ",   // Soft Yellow (Original)
    "#ecffec",   // Soft Mint Green (Original)
    "#fff3eb",   // Peach Tint (Original)
    "#ffe5e5",   // Light Pastel Red
    "#e5f0ff",   // Pastel Blue
    "#f5e5ff",   // Pastel Purple / Lavender
    "#e5ffe9",   // Soft Pastel Green
    "#fffbe5",   // Light Butter Yellow
    "#ffe5f0",   // Light Pastel Pink
    "#e5fff9",   // Soft Aqua
    "#fff0e5",   // Warm Apricot Tint
    "#e5eaff",   // Baby Blue-Purple Mix
    "#f0ffe5",   // Fresh Spring Green
    "#ffe5e5",   // Pale Coral Red
    "#e5fff5",   // Mint White Mix



  ])

  var settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 10,
    slidesToScroll: 1,
    fade: false,
    arrows: true,
    autoplay: 2000,
    centerMode: true,
  };
  return (
    <>  <div className="catSliderSection">
      <div className="container-fluid">
        <h2 className="hd">Featured Catogries</h2>
        <Slider {...settings} className="cat_slider_Main" id="cat_slider_Main">
          {
            itemBg.length !== 0 && itemBg.map((item, index) => {
              return (
                <div className="item" >
                  <div className="info" style={{ background: item }}>
                    <img src="https://wp.alithemes.com/html/nest/demo/assets/imgs/shop/cat-13.png" alt="" />
                    <h5>Cake & Milk</h5>
                    <p>26 items</p>
                  </div>

                </div>
              )
            })
          }

          {/* <div className="item">
            <div className="info">
              <img src="https://wp.alithemes.com/html/nest/demo/assets/imgs/shop/cat-12.png" alt="" />
              <h5>Cake & Milk</h5>
              <p>26 items</p>
            </div>

          </div>
          <div className="item">
            <div className="info">
              <img src="https://wp.alithemes.com/html/nest/demo/assets/imgs/shop/cat-11.png" alt="" />
              <h5>Cake & Milk</h5>
              <p>26 items</p>
            </div>

          </div>
          <div className="item">
            <div className="info">
              <img src="https://wp.alithemes.com/html/nest/demo/assets/imgs/shop/cat-9.png" alt="" />
              <h5>Cake & Milk</h5>
              <p>26 items</p>
            </div>

          </div>
          <div className="item">
            <div className="info">
              <img src="https://wp.alithemes.com/html/nest/demo/assets/imgs/shop/cat-3.png" alt="" />
              <h5>Cake & Milk</h5>
              <p>26 items</p>
            </div>

          </div>
          <div className="item">
            <div className="info">
              <img src="https://wp.alithemes.com/html/nest/demo/assets/imgs/shop/cat-1.png" alt="" />
              <h5>Cake & Milk</h5>
              <p>26 items</p>
            </div>

          </div>
          <div className="item">
            <div className="info">
              <img src="https://wp.alithemes.com/html/nest/demo/assets/imgs/shop/cat-2.png" alt="" />
              <h5>Cake & Milk</h5>
              <p>26 items</p>
            </div>

          </div>
          <div className="item">
            <div className="info">
              <img src="https://wp.alithemes.com/html/nest/demo/assets/imgs/shop/cat-4.png" alt="" />
              <h5>Cake & Milk</h5>
              <p>26 items</p>
            </div>

          </div>
          <div className="item">
            <div className="info">
              <img src="https://wp.alithemes.com/html/nest/demo/assets/imgs/shop/cat-5.png" alt="" />
              <h5>Cake & Milk</h5>
              <p>26 items</p>
            </div>

          </div> */}


        </Slider>
      </div>
    </div></>
  )
}

export default CatSlider
