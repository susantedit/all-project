import React from 'react'
import Button from '@mui/material/Button';

import Slider from "react-slick";
import "../slider/index.css";
import Slide1 from "../../../assests/images/slider-1.png"
import Slide2 from "../../../assests/images/slider-2.png"
import Fade from '@mui/material/Fade';
// import SendOutlinedIcon from '@mui/icons-material/SendOutlined';
import Newsletter from '../../../components/newsletter';
const HomeSlider = () => {

    var settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1 ,
        fade: true,
        arrows: true
    };
    return (
        <section className="homeSlider">
          
            <div className="container-fluid position-relative">
                <Slider {...settings} className="home_slider_Main">
                   <div className="item">
                     <img src={Slide1} className="w-100" />
                     <div className="info">
                        <h2 class="mb-4">
                            Don't miss <br/>
                            Amazing & crazy deals
                        </h2>
                        <p>Sign up for daily newsletter</p>
                     </div>
                   </div>
                   <div className="item">
                     <img src={Slide2} className="w-100" />
                     <div className="info">
                        <h2 class="mb-3">
                            Fresh items <br/>
                            with big discount
                        </h2>
                        <p>Save up to 50% off on your first order</p>
                     </div>
                   </div>
                </Slider>

                <Newsletter/>
            </div>
        </section>
    )
}

export default HomeSlider
