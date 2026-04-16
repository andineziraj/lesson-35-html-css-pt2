var slideIndex = 1; //cili slide eshte aktiv

function showSlides(n){
    var i;
    var slides = document.getElementsByClassName("slide");

    for(i=0; i<slides.length; i++){
        slides[i].style.display = "none";
    }

    if(n > slides.length){
        slideIndex = 1;
    }

    if(n<1){
        slideIndex = slides.length;
    }

    slides[slideIndex-1].style.display = "block";

}
showSlides(1);

function plusSlides(n){
    slideIndex += n;
    showSlides(slideIndex);
}

setInterval(function(){
    plusSlides(1);
}, 3000); //ndryshon slide pas 3 sekonda