import React from 'react'
import SliderBanner from "./slider/index.jsx"
import CatSlider from "../../components/catSlider"
import Banners from "../../components/banners"
import "./style.css"
import Product from '../../components/Products/index.jsx'
import Banner4 from "../../assests/images/banner4.jpg"
import Slider from "react-slick";
import Slide1 from "../../assests/images/slider-1.png"
import TopProducts from "./TopProducts/index.jsx"
import NewsletterImg from "../../assests/images/banner-9.png"
import Newsletter from '../../components/newsletter/index.jsx'
import Footer from '../../components/footer/footer.jsx'

const Home = () => {


  var settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    fade: false,
    arrows: true,
    autoplay: 3000,
    cemterMode: true,
  };

  return (
    <>
      <SliderBanner />
      <CatSlider />
      <Banners />

      <section className="homeProducts">
        <div className="containers-fluid">
          <div className="d-flex align-items-center ">

            <h2 className="hd mb-0 mt-0">Popular Products</h2>
            <ul className="list list-inline ms-auto filterTab">
              <li className="list-inline-item">
                <a className="cursor">All </a>
              </li>
              <li className="list-inline-item">
                <a className="cursor">Milks & Dairies </a>
              </li>
              <li className="list-inline-item">
                <a className="cursor">Coffees & Teas </a>
              </li>
              <li className="list-inline-item">
                <a className="cursor"> Pet Foods </a>
              </li>
              <li className="list-inline-item">
                <a className="cursor">Meats </a>
              </li>
              <li className="list-inline-item">
                <a className="cursor">Vegetables </a>
              </li>
              <li className="list-inline-item">
                <a className="cursor">Fruits </a>
              </li>
            </ul>
          </div>
          <div className="productRow">
            <div className="item">
              <Product tag="Hot" />

            </div>
            <div className="item">
              <Product tag="Sale" />

            </div>
            <div className="item">
              <Product tag="New" />

            </div>
            <div className="item">
              <Product tag="Best" />

            </div>
            <div className="item">
              <Product tag="Trending" />

            </div>
            <div className="item">
              <Product tag="Trending" />

            </div>
            <div className="item">
              <Product tag="Best" />

            </div>
            <div className="item">
              <Product tag="New" />

            </div>
            <div className="item">
              <Product tag="Sale" />

            </div>
            <div className="item">
              <Product tag="Hot" />

            </div>

          </div>
        </div>
      </section>







      <section className="homeProducts homeProductsRow2 pt-0">
        <div className="containers-fluid">
          <div className="d-flex align-items-center ">

            <h2 className="hd mb-0 mt-0">Daily best sells</h2>
            <ul className="list list-inline ms-auto filterTab">
              <li className="list-inline-item">
                <a className="cursor">Featured </a>
              </li>
              <li className="list-inline-item">
                <a className="cursor">Popular</a>
              </li>
              <li className="list-inline-item">
                <a className="cursor">New added </a>
              </li>

            </ul>
          </div>
          <br />
          <br />
          <div className="row">
            <div className="col-md-3">
              <img src={Banner4} className='w-100' />
            </div>
            <div className="col-md-9 pr-5">
              <Slider {...settings} className="prodSlider ">
                <div className="item">
                  <Product tag="Sale" />
                </div>
                <div className="item">
                  <Product tag="Hot" />
                </div>
                <div className="item">
                  <Product tag="Trending" />
                </div>
                <div className="item">
                  <Product tag="Best" />
                </div>
                <div className="item">
                  <Product tag="New" />
                </div>
                <div className="item">
                  <Product tag="Trending" />
                </div>

              </Slider>
            </div>
          </div>

        </div>
      </section>
      <section className="topProductsSection">
        <div className="containers-fluid">
          <div className="row">
            <div className="col">
              <TopProducts title="Top Selling" />

            </div>
            <div className="col">
              <TopProducts title="Trending Products" />
            </div>
            <div className="col">
              <TopProducts title="Recently added" />
            </div>
            <div className="col">
              <TopProducts title="Top Rated" />

            </div>
          </div>
        </div>
      </section>

      <section className="newsLetterSection">
        <div className="containers-fluid">
          <div className="box d-flex align-items-center">
            <div className="info">
              <h2>Stay home & get your daily <br />
                needs from our shop</h2><br />
                <p>Start Your Daily Shopping with <span className=" bbrand">Susant-ecommorce </span></p>
                <br /><br />
                <Newsletter/>
            </div>
            <div className="img">
              <img src={NewsletterImg} className="w-100" />
            </div>

          </div>
        </div>
      </section>
      <Footer />
    </>
  )
}

export default Home
