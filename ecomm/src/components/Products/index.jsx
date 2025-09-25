import React from 'react'
import "./style.css"
import Rating from '@mui/material/Rating';
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';
import ShoppingCartCheckoutOutlinedIcon from '@mui/icons-material/ShoppingCartCheckoutOutlined';
import FavoriteBorderOutlinedIcon from '@mui/icons-material/FavoriteBorderOutlined';
import AltRouteIcon from '@mui/icons-material/AltRoute';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';



const Product = (props) => {
    return (
        <div className="productThumb">
            {
                props.tag !== null && props.tag !== undefined && <span className={`badge ${props.tag}`}>{props.tag}</span>
            }

            <Link>
                <div className="imgWrapper">
                    <img src="https://wp.alithemes.com/html/nest/demo/assets/imgs/shop/product-2-2.jpg" className='w-100' />

                    <div className="overlay transitation">
                        <ul className="list list-inline mb-0">

                            <li className="list-inline-item">


                                <a className="cursor" tooltip="Add to Wishlist ">
                                    <FavoriteBorderOutlinedIcon />
                                </a>

                            </li>
                            <li className="list-inline-item">
                                <a className="cursor" tooltip="Compare" >
                                    <AltRouteIcon className="rotat" />
                                </a>

                            </li>
                            <li className="list-inline-item">
                                <a className="cursor" tooltip="Quick View">
                                    <VisibilityOutlinedIcon />
                                </a>

                            </li>

                        </ul>
                    </div>
                </div>
            </Link>

            <div className="info">
                <span className="d-block catName">

                   Drinks

                </span>
                <h4 className="title"><Link>All Natural Italian-Style Chicken Meatballs</Link></h4>
                <Rating name="half-rating-read" defaultValue={3.5} precision={0.5} readOnly />
                <span className="brand  d-block">By <Link className='text-g'>susant e-commorce</Link></span>

                <div className="d-flex align-items-center mt-3">
                    <div className="d-flex align-items-center">
                        <span className="price text-g font-weight-bold">$28.96</span>
                        <span className="oldPrice">$33</span>
                    </div>
                    <Button className=' ms-auto transition'><ShoppingCartCheckoutOutlinedIcon />Add </Button>
                </div>


            </div>
        </div>
    )
}

export default Product
