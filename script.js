function filterSelection(category){
  let photos = document.getElementsByClassName("photo");

  for(let i=0;i<photos.length;i++){

    if(category === "all"){
      photos[i].style.display = "block";
    }
    else{
      if(photos[i].classList.contains(category)){
        photos[i].style.display = "block";
      }
      else{
        photos[i].style.display = "none";
      }
    }

  }
}
