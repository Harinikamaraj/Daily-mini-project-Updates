let count=0;
const counter = document.getElementById('counter');
const incrementButton = document.getElementById('increment');
const decrementButton = document.getElementById('decrement');
const resetButton = document.getElementById('reset');
const message = document.querySelector('h3');

function updatecounter(){
    counter.textContent = count;
 if (count === 0) {
    message.textContent = "Counter is Zero";
    message.style.color = "gray";
  } else if (count > 0) {
    message.textContent = `Counter is ${count}`;
    message.style.color = "green";
  } else {
    message.textContent = `Counter is ${count}`;
    message.style.color = "red";
  }}
incrementButton.addEventListener('click', () => {
    count++;
    updatecounter();
});
decrementButton.addEventListener('click', () => {
    count--;
    updatecounter();
});
resetButton.addEventListener('click', () => {
    count=0;
    updatecounter();
});
updatecounter();