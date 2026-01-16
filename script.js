/*Bug*/
var display = document.getElementById("display");
/*BUG*/ 
var result = document.getElementById("result"); 

function appendToDisplay(input){
    /*Bug*/ 
    display.value += input; 
}

function clearDisplay(){
    display.value = ""; 
    result.innerHTML = ""; 
}

function calculate(){
    try{
        result.innerHTML = eval(display.value);


    }
    catch{
        result.innerHTML = Error; 
    }
}
function deleteDisplay(){
    var newDisplay = display.value;
    /*Bug*/ 
    display.value = newDisplay.substring(0, newDisplay.length-1); 
}
