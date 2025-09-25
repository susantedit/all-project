import React from 'react'
import Banner1 from "../../assests/images/banner1.jpg"
import Banner2 from "../../assests/images/banner2.jpg"
import Banner3 from "../../assests/images/banner3.jpg"
import "./style.css"
const Banners = () => {
  return (
    <div className="bannerSection">
        <div className="containers-fluid">
            <div className="row">
                <div className="col">
                    <div className="box">
                        <img src={Banner1} className="w-100 transition" />
                        </div>
                </div>
                <div className="col">
                    <div className="box">
                        <img src={Banner2} className="w-100 transition" />
                        </div>
                </div>
                <div className="col">
                    <div className="box">
                        <img src={Banner3} className="w-100 transition" />
                        </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Banners
