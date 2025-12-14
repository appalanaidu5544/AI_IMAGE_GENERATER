import React, { useRef, useState } from 'react';
import './ImageGenerator.css';
import default_image from '../Assets/default_image.svg';

const ImageGenerator = () => {
    const [image_url, setImage_url] = useState("/");

    let inputRef = useRef(null);
    const [loading, setLoading] = useState(false);

    const imageGenerator = async () => {
        if(inputRef.current.value === "") {
            return 0;
        }
        setLoading(true);
        //let secret_key = "YOUR_OPENAI_API_KEY";
        const response = await fetch(
            "https://api.openai.com/v1/images/generations",
            {
                method: "POST",
                // Replace YOUR_OPENAI_API_KEY with your actual OpenAI API key
                // Depending on Git Security reason I will hide this Header block
                /*headers: {
                    "Content-Type": "application/json",
                    Authorization: 
                        `Bearer ${secret_key}`,
                    "User-Agent": "Chrome",
                },*/
                body: JSON.stringify({
                    prompt: `${inputRef.current.value}`,
                    n: 1,
                    size: "512x512",
                }),
            }

        );
        const data = await response.json();
        console.log(data);
        const img_url = data.data[0].url;
        setImage_url(img_url);
        setLoading(false);
    }
    return (
    <div className="ai-image-generator">
      <div className="header">AI Image <span>Generator</span></div>
      <div className="img-loading">
        <div className="image">
            <img className='img' src={image_url==="/"?default_image:image_url} alt='ai-image'/>
        </div>
        <div className="loading">
            <div className={loading? "loading-bar-full":"loading-bar"}></div>
        </div>
        <div className={loading?"loading-text":"display-none"}>Loading....</div>
        <div className="search-box">
            <input type="text" ref={inputRef} className='search-input' placeholder='Describe What You What To See'/>
            <div className="generate-btn" onClick={()=>{imageGenerator()}}>
                Generate
            </div>
        </div>
      </div>
    </div>
  );
}

export default ImageGenerator;