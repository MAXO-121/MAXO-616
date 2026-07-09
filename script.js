function showVideos(){
    document.getElementById("home").style.display="none";
    document.getElementById("player").style.display="none";
    document.getElementById("videos").style.display="block";
}

function goHome(){
    closeVideo();
    document.getElementById("videos").style.display="none";
    document.getElementById("home").style.display="block";
}

function playVideo(title,url){

    document.getElementById("videos").style.display="none";
    document.getElementById("player").style.display="block";

    document.getElementById("videoTitle").innerHTML=title;

    const video=document.getElementById("video");

    video.src=url;

    video.load();

    video.play();

}

function closeVideo(){

    const video=document.getElementById("video");

    video.pause();

    video.currentTime=0;

    document.getElementById("player").style.display="none";

    document.getElementById("videos").style.display="block";

}

const list=document.getElementById("videoList");

videos.forEach(function(item){

    list.innerHTML+=`

    <div class="card"

    onclick="playVideo('${item.title}','${item.url}')">

        <div class="icon">🎬</div>

        <h2>${item.title}</h2>

        <p>برای مشاهده آموزش لمس کنید</p>

    </div>

    `;

});