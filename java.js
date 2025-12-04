const poze = document.querySelectorAll("#tabel_poze section img");
const buline = document.querySelectorAll("#buline_slideshow .bulina");
let indexPoza = 0;
let slideshowInterval = null;

function updateSlideshow() {
    poze.forEach((img, i) => {
        if(i === indexPoza){
            img.classList.add("active");
            img.classList.remove("inactive");
        } else {
            img.classList.remove("active");
            img.classList.add("inactive");
        }
    });

    buline.forEach((b, i) => {
        if(i === indexPoza){
            b.classList.add("active");
        } else {
            b.classList.remove("active");
        }
    });
}

function schimbareSlideshow() {
    indexPoza++;
    if(indexPoza >= poze.length) indexPoza = 0;
    updateSlideshow();
}

function pornireSlideshow() {
    if(!slideshowInterval){
        updateSlideshow();
        slideshowInterval = setInterval(schimbareSlideshow, 3000);
    }
}
const startText = document.getElementById("titlu_slideshow");
startText.addEventListener("dblclick", pornireSlideshow);
buline.forEach(b => {
    b.addEventListener("click", () => {
        indexPoza = parseInt(b.dataset.index);
        updateSlideshow();
        if(slideshowInterval){
            clearInterval(slideshowInterval);
            slideshowInterval = setInterval(schimbareSlideshow, 3000);
        }
    });
});
const sagetaStanga = document.querySelector(".sageta-stanga");
const sagetaDreapta = document.querySelector(".sageta-dreapta");
sagetaStanga.addEventListener("click", () => {
    indexPoza--;
    if(indexPoza < 0) indexPoza = poze.length - 1;
    updateSlideshow();
    if(slideshowInterval){
        clearInterval(slideshowInterval);
        slideshowInterval = setInterval(schimbareSlideshow, 3000);
    }
});
sagetaDreapta.addEventListener("click", () => {
    indexPoza++;
    if(indexPoza >= poze.length) indexPoza = 0;
    updateSlideshow();

    if(slideshowInterval){
        clearInterval(slideshowInterval);
        slideshowInterval = setInterval(schimbareSlideshow, 3000);
    }
});
