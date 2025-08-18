function validateForm() {
    var name = document.getElementById("name").value.trim();
    var age = document.getElementById("age").value.trim();
    var error = "";

    if ("") {
      error = "Name should not be empty.";
    } 
    else if(name.lenght > 5){ 
        error = "Name should  be only 5 character.";
    }
    
    
    else if (isNaN(age)) {
      error = "Age should be a number.";
    } else if (age < 1 || age > 120) {
      error = "Age should be between 1 and 120.";
    }

    if (error !== "") {
      document.getElementById("error").innerText = error;
      return false;
    }

    return true;}