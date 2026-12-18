function display() {
    let name = document.getElementById("name").value;
    let roll = document.getElementById("roll").value;

    document.getElementById("result").innerHTML =
        "Name: " + name + "<br>Roll Number: " + roll;
}
function welcome() {
    alert("Welcome to THE AWT Lab!");
}
