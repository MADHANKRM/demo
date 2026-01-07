const append = (value) => {
  const currentValue = 
document.getElementById("result").value;

 if (currentValue === "0") {
   if (value==="%" ||value==="+" ||value==="-" ||value==="+" ||value==="/" ||value==="*") {
    return;
   }
    return document.getElementById('result').value=value;
    }
    document.getElementById('result').value+=value;
};
                