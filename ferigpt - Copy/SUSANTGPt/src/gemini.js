import { prevuser } from "./context/UserContext";

const Api_Url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=AIzaSyB4fbggJT4bbCec3O2k0lMOC4Ql_5yyVJ0";

export async function generateResponse() {
    let RequestOption = {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            "contents": [{
                "parts": [
                    { "text": prevuser.prompt },
                    ...(prevuser.data ? [{
                        "inline_data": {
                            "mime_type": prevuser.mime_type,
                            "data": prevuser.data
                        }
                    }] : [])
                ]
            }]
        })
    }
    try {
        let response = await fetch(Api_Url, RequestOption);
        let data = await response.json(); // Fixed typo from JSON() to json()
        let apiResponse = data.candidates[0].content.parts[0].text.replace(/\*\*(.*?)\*\*/g, "$1").trim();
        return apiResponse;
    } catch (error) {
        console.error("Error generating response:", error);
    }
}
