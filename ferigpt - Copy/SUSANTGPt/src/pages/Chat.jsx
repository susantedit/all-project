import React, { useContext } from 'react';
import { DataContext, prevuser } from '../context/UserContext';

function Chat() {
    let { input, setInput, feature, setFeature, showResult, setShowResult, setPrevInput, prevFeature, setPrevFeature } = useContext(DataContext);
    return (
        <div className='chat-page'>
            <div className="user">
                {prevFeature === "Upimg" ? (
                    <>
                        <img src={prevuser.imgUrl} alt="" />
                        <span>{prevuser.prompt}</span>
                    </>
                ) : (
                    <span>{prevuser.prompt}</span>
                )}
            </div>
            <div className="ai">
                {prevFeature === "genimg" ? (
                    <>
                        {!showResult ? (
                            <span>Generating image..</span>
                        ) : (
                            <img src={prevuser.imgUrl} alt="" />
                        )}
                    </>
                ) : !showResult ? (
                    <span></span>
                ) : (
                    <span>{showResult}</span>
                )}
            </div>
        </div>
    );
}

export default Chat;