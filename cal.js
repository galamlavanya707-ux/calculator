function addTodisplay(value) {
    console.log(value);
        const display = document.getElementById("display");
        display.value +=value;
}
function cleardisplay() {
    document.getElementById("display").value="";
}
function calculate() {
    document.getElementById("display");
    display.value=eval(display.value);
}
function deletelast() {
    const display=document.getElementById("display");
    display.value=display.value.slice(0,-1);
}