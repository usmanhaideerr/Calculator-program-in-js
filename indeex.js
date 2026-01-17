const disply = document.getElementById("disply");

function appendedTo(input)
{
    disply.value += input;
}



function calaculat()
{
    try{
        disply.value = eval(disply.value);
    }
    catch(error)
    {
        disply.value="error";
    }
}

function clearScreen()
{
    disply.value ="";

}