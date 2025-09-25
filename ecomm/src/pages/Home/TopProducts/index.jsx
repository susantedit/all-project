import React from 'react'
import "./style.css"
import img1 from "../../../assests/images/Thumnail1.jpg"
import img2 from "../../../assests/images/thumbnail-2.jpg"
import img3 from "../../../assests/images/thumbnail-3.jpg"
import { Link } from 'react-router-dom'
import Rating from '@mui/material/Rating';


const TopProducts = (props) => {
    return (
        <>
            <div className="topSelling_box">
                <h3>{props.title}</h3>


                <div className="items d-flex align-items-center">
                    <div className="img">
                        <Link to=" ">
                            <img src={img1} className="w-100" />
                        </Link>
                    </div>

                    <div className="info px-3">
                        <Link to=" ">
                            <h4> Original Chineses carrot by susant ecommorce</h4>

                        </Link>
                        <Rating name="half-rating-read" defaultValue={4.5} precision={0.5} readOnly />
                        <div className="d-flex align-items-center">
                            <span className="price text-g font-weight-bold">$33.96</span>
                            <span className="oldPrice">$38.99</span>
                        </div>

                    </div>
                </div>
                <div className="items d-flex align-items-center">
                    <div className="img">
                        <Link to=" ">
                            <img src={img2} className="w-100" />
                        </Link>
                    </div>

                    <div className="info px-3">
                        <Link to=" ">
                            <h4>
                               Original Nepalease vegatables by susant ecommorce</h4>

                        </Link>
                        <Rating name="half-rating-read" defaultValue={4.5} precision={0.5} readOnly />
                        <div className="d-flex align-items-center">
                            <span className="price text-g font-weight-bold">$35.96</span>
                            <span className="oldPrice">$40.99</span>
                        </div>

                    </div>
                </div>
                <div className="items d-flex align-items-center">
                    <div className="img">
                        <Link to=" ">
                            <img src={img3} className="w-100" />
                        </Link>
                    </div>

                    <div className="info px-3">
                        <Link to=" ">
                            <h4>Original Brazilian juice  by susant ecommorce</h4>

                        </Link>
                        <Rating name="half-rating-read" defaultValue={4.5} precision={0.5} readOnly />
                        <div className="d-flex align-items-center">
                            <span className="price text-g font-weight-bold">$33.96</span>
                            <span className="oldPrice">$38.99</span>
                        </div>

                    </div>
                </div>


            </div>
        </>
    )
}

export default TopProducts
