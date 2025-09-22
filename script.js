let arr = ["maa-durga-img1.jpg","maa-durga-img2.jpg","maa-durga-img3.jpg","maa-durga-img4.jpg"];

let index = 0;

let btns = document.querySelectorAll("button");

let div = document.querySelector(".slider-container");
let img = document.querySelector("img");
let p = document.querySelector("p");

img.src=arr[index];
p.innerText = "Maa Durga is the embodiment of Shakti (Divine Power), who Destroy evil and protects her devotees."


function nextImage(){
    index++;
    if(index>=arr.length){
        index = 0;
    }
    img.src = arr[index];
};

function prevImage(){
    index--;
    if(index < 0){
        index = arr.length - 1;
    }
    img.src = arr[index];
}


for(btn of btns){
    if(btn.innerText = "Next"){
        btn.addEventListener("click",()=>{
            nextImage();
        });
    }else{
        btn.addEventListener("click",()=>{
            prevImage();
        })
    }
}