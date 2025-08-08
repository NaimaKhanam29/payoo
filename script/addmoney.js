//alert();
document.getElementById("add-money").addEventListener("click",
    function(event){
        
        const ammount = document.getElementById("ammount").value;
        //console.log(ammount);
        const convertedAmmount = parseFloat(ammount);
        const pin = document.getElementById("pin-number").value;
        const convertedPin=parseInt(pin);

        const mainBalance= document.getElementById("m-balance")
        .innerText;
        const convertedMainbalance=parseFloat(mainBalance);

        if(convertedPin===1234){
            //console.log("Okay");
            const sum= convertedMainbalance+convertedAmmount;
            //console.log(sum)
            const mainBalance= document.getElementById("m-balance")
        .innerText=sum;
        }
        else{
            console.log("Invalid");
        }  
        
    });