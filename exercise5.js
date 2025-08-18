function javacode(){

   var un = document.getElementById("NAME").value;
      var e = document.getElementById("EMAIL").value;
      var p= document.getElementById("PASS").value;
      var ph=document.getElementById("PHNO").value;
      var error = document.getElementById("ERROR");
      error.innerText = "";

   if ((un === "") || ( e === "" )||( p === "")||( ph ==="")) {
        error.innerText = "All fields are required!";
        return false; 
      }


var emailPattern= /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

if (!emailPattern.test(e)) {
        error.innerText = "Invalid email format!";
        return false;
    }

    
var passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

if (!passwordPattern.test(p)) {
    error.innerText = "Password must be at least 8 characters and include uppercase, lowercase, number, and special character!";
    return false;
}

if(ph.length!==10){
   
error.innerText ="enter 10 digits phn";
return false;
}

alert("Form submitted successfully!");
      return true; // allow form submission


}