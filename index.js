
import {navbar,belownav} from "./src/navbar.js"

let nav = document.querySelector("#navbar");
nav.innerHTML = navbar();

let below_nav = document.querySelector("#belowNav");
below_nav.innerHTML = belownav();

let searchVideos = async () => {

    try {
        let API_KEY = `AIzaSyDaZJFVb6R2-Ek4RyMV8T7DJlwTrEyqlM0`;

        let search_term = document.querySelector("#search_term").value;
    
        let response = await fetch(`https://youtube.googleapis.com/youtube/v3/search?part=snippet&maxResults=50&q=${search_term}&key=${API_KEY}`);
    
        let data = await response.json();

        let actual_data = data.items;
        // console.log('actual_data:', actual_data)
        append(actual_data);
        localStorage.setItem("actual_data", JSON.stringify(actual_data));
    }
    catch(error){
        console.log("error:", error);
    }
}

document.querySelector("#search").addEventListener("click",searchVideos);

// appending
function append(data){
    
    let YouTube = document.querySelector("#youtube");
    YouTube.innerHTML = null;
    
    data.forEach(({snippet, id:{videoId}}) => {
        
        let mainDiv = document.createElement("div");
        mainDiv.className = 'one_video_container';

        mainDiv.onclick = () => {
            showDetails(snippet,videoId);
        }

        ////////////////
        let imgTag = document.createElement("img");
        imgTag.src = snippet.thumbnails.high.url;

        let image_container = document.createElement("div");
        image_container.className = "image_container";
        image_container.append(imgTag);
        /////////////////////
        
        ////////////////////
        let pTag1 = document.createElement("p");
        pTag1.innerText = snippet.title;

        let pTag2 = document.createElement("p");
        pTag2.innerText = snippet.channelTitle;

        let pTag3 = document.createElement("p");
        pTag3.innerText = snippet.publishedAt;

        let detail_container_right = document.createElement("div");
        detail_container_right.append(pTag1, pTag2, pTag3);
        detail_container_right.className = "detail_container_right";
        //////////////////////

        let logo = document.createElement("img");
        logo.src = snippet.thumbnails.default.url;
        // logo.src = "https://www.freeiconspng.com/uploads/youtube-logo-png-hd-21.png";
        logo.className = "youtubelogo"

        let logo_container = document.createElement("div");
        logo_container.className = "logo_container";
        logo_container.append(logo);

        ///////////////////////////
        let detail_container = document.createElement("div");
        detail_container.className = "detail_container";
        detail_container.append(logo_container, detail_container_right);

        mainDiv.append(image_container, detail_container);

        YouTube.append(mainDiv);
    })
}


// showing clicked video details on new page
function showDetails(videoDetails,videoId) {
    
    localStorage.setItem("videoDetails", JSON.stringify(videoDetails));
    localStorage.setItem("videoId",JSON.stringify(videoId));

    window.location.href = "video.html";
}


window.onload = function () {

    let data = JSON.parse(localStorage.getItem('actual_data'));
    if(data) {
        append(data);
    }
}