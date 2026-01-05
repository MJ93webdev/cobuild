const btnFeatured = document.querySelectorAll(".btn-featured");
const imgFeaturedContainer = document.querySelectorAll(".img-featured");

let albumImages = Array.from(document.querySelectorAll(".img-featured .bg-image"));

btnFeatured.forEach(btn => {
    btn.addEventListener("click",e=>{
        albumImages.splice(0, albumImages.length);
       
        btnFeatured.forEach(  btn =>  btn.classList.remove("active"));
        e.target.classList.add("active");
        switch(e.target.innerHTML){
          case "All /" :  imgFeaturedContainer.forEach(container => {
            container.style.display = "grid";
            albumImages.push(container.querySelector(".bg-image"));
          })
          break;
          case "Building /" :  imgFeaturedContainer.forEach(container =>{
            if(container.querySelector(".bg-image").src.includes("featured_2") ||
               container.querySelector(".bg-image").src.includes("featured_5") ||
               container.querySelector(".bg-image").src.includes("featured_6")){
                container.style.display = "none"
            }else{
                container.style.display = "grid"
                albumImages.push(container.querySelector(".bg-image"));
            }
        })
          break;
          case "Construction /" :  imgFeaturedContainer.forEach(container =>{
            if(container.querySelector(".bg-image").src.includes("featured_1") ||
               container.querySelector(".bg-image").src.includes("featured_3") ||
               container.querySelector(".bg-image").src.includes("featured_4") ||
               container.querySelector(".bg-image").src.includes("featured_6")){
                container.style.display = "none"
            }else{
                container.style.display = "grid"
                albumImages.push(container.querySelector(".bg-image"));
            }
            })
          break;
          case "Planning" :  imgFeaturedContainer.forEach(container =>{
            if(!container.querySelector(".bg-image").src.includes("featured_6") ){
                container.style.display = "none"
            }else{
                container.style.display = "grid"
                albumImages.push(container.querySelector(".bg-image"));
            }
            })
          break;
        }

    })
});

imgFeaturedContainer.forEach(container => {
    container.addEventListener("mouseenter", e=>{
        e.target.querySelector(".bg-image").style.scale = "110%";
    })
    container.addEventListener("mouseleave", e=>{
        e.target.querySelector(".bg-image").style.scale = "100%";
    })
})

// navbar

const nav = document.querySelector(".nav--primary");
const navBtn = document.querySelector("header .nav-btn");
const header = document.querySelector("header");
const logo = document.querySelector(".logo");

navBtn.addEventListener("click", ()=>{
    if(nav.getAttribute("data-visible") === "true"){
        nav.setAttribute("data-visible", "false");
    }else{
        nav.setAttribute("data-visible", "true");
    }
})

window.addEventListener("scroll",(e)=>{
    if(window.scrollY > 20){
        header.style.background = "#fff"
        logo.src= "./src/assets/icons/logo-dark.png";
        header.style.color = "#000"
    }else{
        header.style.background = "transparent"
        logo.src= "./src/assets/icons/logo-light.png";
        header.style.color = "#fff"
    }
})