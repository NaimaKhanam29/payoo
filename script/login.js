document.getElementById("login-btn").addEventListener("click",
    function(event){
        event.preventDefault();
        const accountNumber= document.getElementById("account-Number").value;
       
        const pin= document.getElementById("pin-number").value;
       // console.log( accountNumber,pin);
const convertedPin=parseInt(pin)

       if(accountNumber.length===11){
        if(convertedPin===1234){
            window.location.href="./main.html"
        }
        else{
            console.log("pin okay")
        }
    }
    else{

    }
    console.log("Invalid");
        
       }
);
