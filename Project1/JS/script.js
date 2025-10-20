/* console.log("Hello There ! ");
var animals =["Elephant", "Lion", "Bird"];
console.log(typeof animals +"and length is " + animals.length); */
// Display an uneven number
/* for (var i = 0; i<100; i++)
{
    if(i%2==0)
    {
        continue;
    }
    console.log(i);
} 
var i = 0;
while(i<100)
{
    i++;
    if(i%2==0)
    {
        continue;
    }
    else
    {
        console.log(i);
    }
    
}*/
// DOM Manipulation 
/*console.log(document.getElementById("nav-bar"));
var links = document.getElementsByClassName("nav-link");
links[0].innerHTML = "Acceuil";
console.log(document.getElementsByTagName('header')[0].innerHTML);
document.querySelector(".row a").setAttribute("href","https://www.google.com/?zx=1760919180508&no_sw_cr=1");
*/
const signUpButton = document.querySelector(".btn");
var textToDisplay = document.querySelector(".hidden");
function change()
{
    textToDisplay.classList.toggle('hidden');
    if(signUpButton.innerHTML == "Clicked")
    {
        signUpButton.innerHTML = "Sign Up"
    }
    else
    {
        signUpButton.innerHTML = "Clicked"
    }
}

signUpButton.onclick = change;




















