const changeText = document.getElementById("change-itmes");
const wordsArray = ["Hansaka Ravishan","From Sri Lanka"];
const stars = document.querySelectorAll(".star");
let variable = 0;

setInterval(()=>{
    variable === 0 ? variable++ : variable=0;
    changeText.innerHTML = wordsArray[variable];
    changeText.style.top
},3000)

stars.forEach(s => {
  s.style.top = `${Math.random() * window.innerHeight}px`;
  s.style.left = `${Math.random() * window.innerWidth}px`;
});

setInterval(() => {
  stars.forEach(s => {
    let top = parseFloat(s.style.top) || 0;
    let left = parseFloat(s.style.left) || 0;

    // Move star diagonally
    top -= 0.5;   // move up
    left += 0.5;  // move right

    // Wrap around when out of bounds
    if (top < 0) top = window.innerHeight;
    if (left > window.innerWidth) left = 0;

    s.style.top = `${top}px`;
    s.style.left = `${left}px`;
  });
}, 30);