
import { navbar } from "./src/navbar.js"
let nav = document.querySelector("#navbar");
nav.innerHTML = navbar();

let myData = JSON.parse(localStorage.getItem("videoDetails"));
let videoid = JSON.parse(localStorage.getItem("videoId"));

window.onload = function () {
    append(myData, videoid);
}

function append(snippet, videoid) {
    let YouTube = document.querySelector("#youtube");
    YouTube.innerHTML = null;

    let mainDiv = document.createElement("div");
    mainDiv.className = 'one_video_container';

    let iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube.com/embed/${videoid}?autoplay=1&mute=1&videoEmbeddable=true&type=playlist`;
    iframe.className = 'iframeTag';

    iframe.setAttribute('allowfullscreen', true);
    iframe.setAttribute('autoplay', true);

    // <iframe width="560" height="315" src="" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

    ////////////////
    let imgTag = document.createElement("img");
    imgTag.src = snippet.thumbnails.high.url;
    imgTag.className = "videoImage"

    ////////////////////
    let pTag1 = document.createElement("p");
    pTag1.innerText = snippet.title;
    pTag1.className = "videoDescription";

    mainDiv.append(iframe, pTag1);
    YouTube.append(mainDiv);
}


// appending side window videos..
let actual_data = JSON.parse(localStorage.getItem('actual_data'));

append_more_videos(actual_data);

function append_more_videos(actual_data) {

    let more_videos_div = document.getElementById("more_videos");

    actual_data.forEach(({ snippet, id: { videoId } }) => {

        let mainDiv = document.createElement("div");
        mainDiv.className = 'side_video_card';

        mainDiv.onclick = function () {
            // localStorage.setItem("videoId",JSON.stringify(videoId))
            append(snippet, videoId);
            console.log(videoId);
        }


        let image_container = document.createElement("div");
        image_container.className = 'side_image_container';

        let image = document.createElement("img");
        image.src = snippet.thumbnails.default.url;

        image_container.append(image);

        let detail_container = document.createElement("div");
        detail_container.className = 'detail_container';

        let title = document.createElement("p");
        title.innerText = snippet.description;

        let name = document.createElement("p");
        name.innerText = snippet.channelTitle;

        detail_container.append(title, name);

        mainDiv.append(image_container, detail_container);

        more_videos_div.append(mainDiv);

    })

};