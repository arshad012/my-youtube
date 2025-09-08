
function navbar(){
        return `<div class="div_card img">
        <i class="fa-sharp fa-solid fa-bars"></i>
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-Xp4c6vrPIHAt3Finb79Kc6DFrRvcFu2bsg&usqp=CAU" alt="Error">
    </div>
    
    <div class="nav_mid_div">
        <input id="search_term" type="text" placeholder="Search"><br>
        <div id="search">
            <i class="fa-solid fa-magnifying-glass"></i>
        </div>
        
    </div>
    
    <div class="div_card">
        <i class="fa-sharp fa-solid fa-video"></i>
        <i class="fa-regular fa-bell"></i>
        <div id="email_pic">A</div>
    </div>`;
}

function belownav(){
    return `<div id="below_nav">
    <p>All</p>
    <p>New to you</p>
    <p>Live</p>
    <p>Music</p>
    <p>Mixed</p>
    <p>Rajpal yadav</p>
    <p>Muvies musical</p>
    <p>Sitcoms</p>
    <p>chill-out music</p>
    <p>Thrillers</p>
    <p>Laghter</p>
    <p>Gaming</p>
    <p>Apple</p>
</div>`;
}

export {navbar, belownav};