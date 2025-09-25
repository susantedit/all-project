import React from 'react'
import "../App.css"
import { RiImageAiLine } from "react-icons/ri";
import { RiImageAddLine } from "react-icons/ri";
import { IoChatbubbleEllipsesOutline } from "react-icons/io5";

const Home = () => {
  return (
    <div className='home'>
        <nav>
            <div className="logo">
                SUSANT AI BOT
            </div>
        </nav>
      <div className="hero">
        <span>How can i help you...?</span>
        <div className="cate">
            <div className="upImg">
            <RiImageAddLine />
            <span>Uplod images</span>
            </div>
            <div className="genImg">
            <RiImageAiLine />
            
            <span>Generate images</span>
            </div>
            <div className="chat">
            <IoChatbubbleEllipsesOutline />
            <span>Lets chat</span>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Home
