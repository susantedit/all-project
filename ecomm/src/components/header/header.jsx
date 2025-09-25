import React, { useEffect, useRef, useState } from "react";
import "../header/header.css";
import Logo from "../../assests/images/susant.svg";
import SavedSearchIcon from '@mui/icons-material/SavedSearch';
import Select from '../selectDrop/select';
import axios from 'axios';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import IconCompare from "../../assests/images/icon-compare.svg"
import IconHeart from "../../assests/images/icon-heart.svg"
import IconCart from "../../assests/images/icon-cart.svg"
import IconUser from "../../assests/images/icon-user.svg"
import Button from '@mui/material/Button';
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';
import AddLocationAltOutlinedIcon from '@mui/icons-material/AddLocationAltOutlined';
import FavoriteBorderOutlinedIcon from '@mui/icons-material/FavoriteBorderOutlined';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import LogoutOutlinedIcon from '@mui/icons-material/LogoutOutlined';
import ClickAwayListener from '@mui/material/ClickAwayListener';
import Nav from "../nav/nav"
const Header = () => {
   const [isOpenDropDown, setisOpenDropDown] = useState(false);
   const headerRef = useRef()
   const [categories] = useState([
      'Milks and Dairies',
      'Wines & Drinks',
      'Clothing & beauty',
      'Fresh Seafood',
      'Pet Foods & Toy',
      'Fast food',
      'Books',
      'Vegetables',
      'Fresh Fruit',
      'Bread and Juice',
      'Phone',
      'Pc and its components ',
      'Gadgets',
      'others'
   ]);
   const [countryList, setCountryList] = useState([]);

   useEffect(() => {
      getCountry('https://countriesnow.space/api/v0.1/countries/');
   }, []);

   const getCountry = async (url) => {
      try {
         await axios.get(url).then((res) => {
            if (res !== null) {
               const tempList = [];
               res.data.data.forEach((item) => {
                  tempList.push(item.country);
               });
               setCountryList(tempList);
            }
         });
      } catch (error) {
         console.log(error.message);
      }
   };
   useEffect(() => {
      window.addEventListener("scroll", () => {
         let position = window.pageYOffset;
         if (position > 100) {
            headerRef.current.classList.add("fixed")
         } else {
            headerRef.current.classList.remove("fixed")
         }
      })

   }, [])
   return (
      <>
         <div className="headerWrapper" ref={headerRef}>
            <header >
               <div className="container-fluid">
                  <div className="row">
                     <div className="col-sm-2">
                        <img src={Logo} alt="Logo" />
                     </div>
                     {/* header start */}
                     <div className="col-sm-5">
                        <div className="headerSearch d-flex align-items-center">
                           <Select data={categories} placeholder={'All categories...'} icon={false} />
                           <div className="search">
                              <input type="text" placeholder="Search items ..." />
                              <SavedSearchIcon className='searchIcon cursor' />
                           </div>
                        </div>
                     </div>
                     {/* header end */}
                     <div className="col-sm-5 d-flex  align-items-center">
                        <div className="ml-auto d-flex  align-items-center">
                           <div className="countryWrapper">
                              <Select data={countryList} placeholder={'Your location...'} icon={<LocationOnOutlinedIcon style={{ opacity: '0.5' }} />} />
                           </div>
                           <ClickAwayListener onClickAway={() => setisOpenDropDown(false)}>

                              <ul className="list list-inline mb-0 headerTabs">
                                 <li className="list-inline-item">
                                    <span> <img src={IconCompare} />
                                       <span className="badge bg-success rounded-circle">3</span>
                                       Compare
                                    </span>
                                 </li>
                                 <li className="list-inline-item">
                                    <span> <img src={IconHeart} />
                                       <span className="badge bg-success rounded-circle">6</span>
                                       wishlist
                                    </span>
                                 </li>

                                 <li className="list-inline-item">
                                    <span> <img src={IconCart} />
                                       <span className="badge bg-success rounded-circle">2</span>
                                       Cart
                                    </span>
                                 </li>

                                 <li className="list-inline-item" >
                                    <span onClick={() => setisOpenDropDown(!isOpenDropDown)}>
                                       <img src={IconUser} />
                                       <span className="badge bg-success rounded-circle" hidden>3</span>
                                       Account
                                    </span>
                                    {
                                       isOpenDropDown !== false &&
                                       <ul className="dropdownMenu">
                                          <li>
                                             <Button className="align-items-center"><AccountCircleOutlinedIcon />My Account</Button>
                                             <Button><AddLocationAltOutlinedIcon />Order tracking</Button>
                                             <Button><FavoriteBorderOutlinedIcon />My whishlist</Button>
                                             <Button><SettingsOutlinedIcon />Setting </Button>

                                             <Button><LogoutOutlinedIcon />Sign Out </Button>
                                          </li>
                                       </ul>
                                    }

                                 </li>

                              </ul>
                           </ClickAwayListener>

                        </div>



                     </div>
                  </div>
               </div>
            </header>
            <Nav />
         </div>
         <div className="afterHeader"></div>
      </>
   );
};

export default Header;