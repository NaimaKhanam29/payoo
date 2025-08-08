document.getElementById('add-money').addEventListener("click",function(event){
    event.preventDefault();
    const pinNumber=document.getElementById("pin-number").value;
   // console.log(pinNumber)

   const convertedPin=parseInt(pinNumber);
   const ammount=document.getElementById("ammount").value;
   const convertedAmmount=parseFloat(ammount);
   const mainBalance=document.getElementById("m-balance").innerText;
const convertedmainBalance=parseFloat(mainBalance);


   if(ammount){
    if(convertedPin===1234){
       // console.log("ok")
       const sum=convertedmainBalance+convertedAmmount;
       document.getElementById("m-balance").innerText=sum;
    }
else{
alert("Enter pin")
}
   
   } 
   else{
   alert("Enter ammount")
   }
});