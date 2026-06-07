let btn = document.getElementById("btn");
let h2 = document.querySelector("h2");

btn.addEventListener("click", () => {
  let rndnumber1 = Math.floor(Math.random() * 6) + 1;
  let randomimage1 = "./images/" + "Dice-" + rndnumber1 + ".png";

  let image1 = document.querySelectorAll("img")[0];

  let setimage1 = image1.setAttribute("src", randomimage1);

  let rndnumber2 = Math.floor(Math.random() * 6) + 1;
  let randomimage2 = "./images/" + "Dice-" + rndnumber2 + ".png";

  let image2 = document.querySelectorAll("img")[1];

  let setimage2 = image2.setAttribute("src", randomimage2);

  if(rndnumber1 > rndnumber2){
    h2.innerText = "Player 1 Wins"
  }
  else if(rndnumber2 > rndnumber1){
    h2.innerText = "Player 2 Wins"
  }
  else
  {
    h2.innerText = "Draw game";
  }


});
