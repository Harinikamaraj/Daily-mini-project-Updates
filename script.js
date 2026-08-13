const display = document.getElementById('display');
const buttons = document.querySelectorAll('.button');
buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.textContent;
        if(value==='C'){
            display.textContent = '';
        }else if(value==='Back'){
            display.textContent = display.textContent.slice(0,-1);
        }else if(value=== '='){
            try{
                display.textContent = eval(display.textContent);
            }catch{
                display.textContent = 'Error';
            }
        }
        else{
            display.textContent += value;
        }
    });
});