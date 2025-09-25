import React, { useContext } from 'react';
import "../App.css";
import { RiImageAiLine, RiImageAddLine } from "react-icons/ri";
import { IoChatbubbleEllipsesOutline } from "react-icons/io5";
import { FaPlus, FaLongArrowAltUp } from "react-icons/fa";
import { DataContext, user, prevuser } from '../context/UserContext';
import Chat from './Chat'; // Assuming you have a Chat component
import { generateResponse } from '../gemini';

function Home() {
    let { startRes, setStartRes, popUp, setPopUp, input, setInput, feature, setFeature, showResult, setShowResult, setPrevInput, prevFeature, setPrevFeature } = useContext(DataContext);

    async function handleSubmit(e) {
        e.preventDefault();
        
        setStartRes(true);
        setPrevFeature(feature)
        
        setShowResult("");
        
        setPrevInput(input);
        
        // Preserving previous user data
        prevuser.data = user.data;
        prevuser.mime_type = user.mime_type;
        prevuser.prompt = input;
        prevuser.imgUrl = user.imgUrl;

        setInput("");
        
        // Generate response
        let result = await generateResponse(); // No need to pass prevUser as it's imported globally
        setShowResult(result);
        setFeature("chat")
        user.data = null;
        user.mime_type = null;
        user.imgUrl = null;
    }

    function handleImage(e) {
        setFeature("upImg");
        let file = e.target.files[0];

        let reader = new FileReader();
        reader.onload = (event) => {
            console.log(event);

            let base64 = event.target.result.split(",")[1];
            user.data = base64;
            user.mime_type = file.type;
            user.imgUrl = `data:${user.mime_type};base64,${user.data}`;
            console.log(user.imgUrl);
        };

        reader.readAsDataURL(file);
    }

    return (
        <div className='home'>
            <nav>
                <div className="logo"onClick={()=>
                    {
                        setStartRes(false)
                        setFeature("chat") 
                        
                    }
                }>
                    SUSANT-GPT
                </div>
            </nav>

            <input type="file" accept='image/*' hidden id='inputImg' onChange={handleImage} />
            {!startRes ? (
                <div className="hero">
                    <span id="tag">How can I support you ..?</span>
                    <div className="cate">
                        <div className="upImg" onClick={() => {
                            document.getElementById("inputImg").click();
                        }}>
                            <RiImageAddLine />
                            <span>Upload Images</span>
                        </div>
                        <div className="genImg" onClick={() => setFeature("genImg")}>
                            <RiImageAiLine />
                            <span>Generate Images</span>
                        </div>
                        <div className="chat" onClick={() => setFeature("chat")}>
                            <IoChatbubbleEllipsesOutline />
                            <span>Chat with me</span>
                        </div>
                    </div>
                </div>
            ) : (
                <Chat />
            )}

            <form className="input-box" onSubmit={handleSubmit}>
                {popUp ? (
                    <div className="pop-up">
                        <div className="select-up" onClick={() => {
                            document.getElementById("inputImg").click();
                        }}>
                            <RiImageAddLine />
                            <span>Upload Images</span>
                        </div>
                        <div className="select-gen" onClick={() => setFeature("genImg")}>
                            <RiImageAiLine />
                            <span>Generate Images</span>
                        </div>
                    </div>
                ) : null}

                <div id="add" onClick={() => setPopUp(prev => !prev)}>
                    {feature === "genImg" ? <RiImageAiLine id="genImg" /> : <FaPlus />}
                </div>
                <input type="text" placeholder='Ask anything without dare...' onChange={(e) => setInput(e.target.value)} value={input} />
                {input ? (
                    <button id="submit">
                        <FaLongArrowAltUp />
                    </button>
                ) : null}
            </form>
        </div>
    );
}

export default Home;