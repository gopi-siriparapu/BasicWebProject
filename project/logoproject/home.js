var allImages=document.images;
console.log(allImages);
for(i=0;i<=allImages.length-1;i++){
    allImages[i].src=`../asserts/jpg imge (${i+1}).jpg`
}