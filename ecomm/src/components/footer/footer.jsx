import React from 'react'
import "./footer.css"
import Icon1 from "../../assests/images/icon-1.svg"
import Icon2 from "../../assests/images/icon-2.svg"
import Icon3 from "../../assests/images/icon-3.svg"
import Icon4 from "../../assests/images/icon-4.svg"
import Icon5 from "../../assests/images/icon-5.svg"
import Logo from "../../assests/images/susant.svg"
import { Link } from 'react-router-dom'
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import AddIcCallOutlinedIcon from '@mui/icons-material/AddIcCallOutlined';
import DraftsOutlinedIcon from '@mui/icons-material/DraftsOutlined';
import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined';
import appStore from "../../assests/images/app-store.jpg"
import playStore from "../../assests/images/google-play.jpg"
import paymentImage from "../../assests/images/payment-method.png"
import PhoneCallbackOutlinedIcon from '@mui/icons-material/PhoneCallbackOutlined';
import FacebookOutlinedIcon from '@mui/icons-material/FacebookOutlined';
import InstagramIcon from '@mui/icons-material/Instagram';
import TwitterIcon from '@mui/icons-material/Twitter';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import PinterestIcon from '@mui/icons-material/Pinterest';
import Discord from "../../assests/images/discord-icon.svg";
// import { FaDiscord } from "react-icons/fa";

const Footer = () => {
    return (
        <>
            <div className="footerWrapper">
                <div className="footerBoxes">
                    <div className="containers-fluid">
                        <div className="row">
                            <div className="col">
                                <div className="box d-flex align-items-center w-100">
                                    <span><img src={Icon1} /></span>
                                    <div className="info">
                                        <h4>Best prices & offers</h4>
                                        <p>Orders $50 or more</p>
                                    </div>

                                </div>
                            </div>
                            <div className="col">
                                <div className="box d-flex align-items-center w-100">
                                    <span><img src={Icon2} /></span>
                                    <div className="info">
                                        <h4>Fair delivery</h4>
                                        <p>27/4 amazing services</p>
                                    </div>

                                </div>
                            </div>
                            <div className="col">
                                <div className="box d-flex align-items-center w-100">
                                    <span><img src={Icon3} /></span>
                                    <div className="info">
                                        <h4>Great daily deal</h4>
                                        <p>When you sign up</p>
                                    </div>

                                </div>
                            </div>
                            <div className="col">
                                <div className="box d-flex align-items-center w-100">
                                    <span><img src={Icon4} /></span>
                                    <div className="info">
                                        <h4>Wide assortment</h4>
                                        <p>Mega Discounts</p>
                                    </div>

                                </div>
                            </div>
                            <div className="col">
                                <div className="box d-flex align-items-center w-100">
                                    <span><img src={Icon5} /></span>
                                    <div className="info">
                                        <h4>Easy returns</h4>
                                        <p>Within 30 days</p>
                                    </div>

                                </div>
                            </div>

                        </div>
                    </div>
                </div>
                <footer>
                    <div className="containers-fluid">
                        <div className="row">
                            <div className="col-md-3 part1">
                                <Link to='/'> <img src={Logo} /></Link>
                                <br /><br />
                                <p>Awesome grocery store website
                                    for best deals
                                </p>
                                <br />

                                <p><LocationOnOutlinedIcon /> <strong>Address:</strong> suryabyinak , bhaktapur ,nepal  </p>

                                <p> <AddIcCallOutlinedIcon /> <strong>Call Np(+977): </strong>9708838261</p>
                                <p><DraftsOutlinedIcon /> <strong>Email:</strong> susantedit@gmail.com</p>
                                <p><AccessTimeOutlinedIcon /> <strong>Hours:</strong> 10:00 - 18:00, Sun - Fri</p>
                            </div>
                            <div className="col-md-6 part2">
                                <div className="row">
                                    <div className="col">
                                        <h3>Company</h3>
                                        <ul class="footer-list mb-sm-5 mb-md-0">
                                            <li><Link to="#">About Us</Link></li>
                                            <li><Link to="#">Delivery Information</Link></li>
                                            <li><Link to="#">Privacy Policy</Link></li>
                                            <li><Link to="#">Terms & Conditions</Link></li>
                                            <li><Link to="#">Contact Us</Link></li>
                                            <li><Link to="#">Support Center</Link></li>
                                            <li><Link to="#">Careers</Link></li>
                                        </ul>
                                    </div>
                                    <div className="col">
                                        <h3>Account</h3>
                                        <ul className="footer-list mb-sm-5 mb-md-0">
                                            <li><Link to="#">Sign In</Link></li>
                                            <li><Link to="#">View Cart</Link></li>
                                            <li><Link to="#">My Wishlist</Link></li>
                                            <li><Link to="#">Track My Order</Link></li>
                                            <li><Link to="#">Help Ticket</Link></li>
                                            <li><Link to="#">Shipping Details</Link></li>
                                            <li><Link to="#">Compare Products</Link></li>
                                        </ul>
                                    </div>
                                    <div className="col">
                                        <h3>Business</h3>
                                        <ul className="footer-list mb-sm-5 mb-md-0">
                                            <li><Link to="#">Become a Vendor</Link></li>
                                            <li><Link to="#">Affiliate Program</Link></li>
                                            <li><Link to="#">Farm Business</Link></li>
                                            <li><Link to="#">Farm Careers</Link></li>
                                            <li><Link to="#">Our Suppliers</Link></li>
                                            <li><Link to="#">Accessibility</Link></li>
                                            <li><Link to="#">Promotions</Link></li>
                                        </ul>
                                    </div>
                                    <div className="col">
                                        <h3>Dairy & Beverages</h3>
                                        <ul className="footer-list mb-sm-5 mb-md-0">
                                            <li><Link to="#">Milk &amp; Flavoured Milk</Link></li>
                                            <li><Link to="#">Butter and Margarine</Link></li>
                                            <li><Link to="#">Eggs Substitutes</Link></li>
                                            <li><Link to="#">Marmalades</Link></li>
                                            <li><Link to="#">Sour Cream and Dips</Link></li>
                                            <li><Link to="#">Tea &amp; Kombucha</Link></li>
                                            <li><Link to="#">Cheese</Link></li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-3 part3">
                                <h3>Install App </h3>
                                <br />
                                <p>From App or Google Store</p>
                                <div className="d-flex">
                                    <Link to=""> <img src={appStore} width={150} /></Link>
                                    <Link to=""> <img src={playStore} width={150} /></Link>
                                </div>
                                <br />
                                <p>Secured Payment Gateways</p>
                                <img src={paymentImage} />
                            </div>
                        </div>
                        <hr />
                        <div className="row lastStrip">
                            <div className="col-md-3 ">
                                <p>© 2022, Susant Ecommerce
                                    All rights reserved</p>
                            </div>
                            <div className="col-md-6 d-flex">
                                <div className="m-auto d-flex align-items-center">
                                    <div className="phNo d-flex align-items-center mx-5">
                                        <span><PhoneCallbackOutlinedIcon /></span>
                                        <div className="info ml-3">
                                            <h4 className="text-g mb-0">9708838261</h4>
                                            <p className='mb-0'>24/7 Support Center</p>
                                        </div>
                                    </div>
                                    <div className="phNo d-flex align-items-center mx-5">
                                        <span><PhoneCallbackOutlinedIcon /></span>
                                        <div className="info ml-3">
                                            <h4 className="text-g mb-0">9708838261</h4>
                                            <p className='mb-0'>24/7 Support Center</p>
                                        </div>
                                    </div>

                                </div>

                            </div>
                            <div className="col-md-3">
                                <div className="d-flex align-items-center">
                                    <h5 className='mx-3'>Follow us</h5>
                                    <ul className="list list-inline">
                                        <li className="list-inline-item">
                                            <Link to={"https://www.facebook.com/kantarajluitel?rdid=CoNJrV9huOrzRVIv&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1DjyZk9mFz%2F#"}><FacebookOutlinedIcon/></Link>
                                        </li>
                                        <li className="list-inline-item">
                                            <Link to={"https://www.instagram.com/susantgamerz/"}><InstagramIcon/></Link>
                                        </li>
                                        <li className="list-inline-item">
                                            <Link to={"https://www.linkedin.com/in/kantaraj-luitel"}><LinkedInIcon/></Link>
                                        </li>
                                        <li className="list-inline-item">
                                            <Link to={"https://x.com/susantedit"}><TwitterIcon/></Link>
                                        </li>
                                        <li className="list-inline-item">
                                            <Link to={"https://www.pinterest.com/susantluitel/"}><PinterestIcon/></Link>
                                        </li>
                                        {/* <li className="list-inline-item">
                                            <Link to={"https://discord.gg/ZzytUMjY"}><FaDiscord /></Link>
                                        </li> */}
                                    </ul>
                                </div>
                                    <br/>
                                    
                                     <p class="font-sm">Up to 15% discount on your first subscribe</p>

                            </div>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    )
}

export default Footer
