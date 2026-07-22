const navlist =document.getElementById('navlist')
const hamburger =document.getElementById('hamburger')
const closeBtn = document.getElementById("closeBtn");

// Click Event 

hamburger.addEventListener('click', ()=>{
    navlist.classList.toggle('navlist-active')

    navlist.classList.add("navlist-active");

})

closeBtn.addEventListener("click", () => {
    navlist.classList.remove("navlist-active");
});