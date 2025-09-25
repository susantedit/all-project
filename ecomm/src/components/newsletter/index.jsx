import React from 'react'
import "./style.css"
import SendIcon from '@mui/icons-material/Send';
import Button from '@mui/material/Button';



const Newsletter = () => {
    return (
        <>
            <div className="newsLetterBanner">
                <SendIcon />
                <input type="text" placeholder="Enter Your Email Address" />
                <Button className='bg-g'>Subscribe.....</Button>
            </div>
        </>
    )
}

export default Newsletter
