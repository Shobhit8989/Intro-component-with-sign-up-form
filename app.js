document.getElementById("loginform").addEventListener("submit", function (event) {
    event.preventDefault();
    let erroMsg = "hello";
    let fname = document.getElementById("fname").value.trim();
    let lname = document.getElementById("lname").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (fname === "") {
        alert("Enter the First Name");

    }
    else if (lname === "") {
        alert("Last Name can't be empty");
    }
    else if (!email.match(emailPattern)) {
        alert("Please Enter a Valid Email");
    }
    else if (password === "") {
        alert("Password can't be empty");
    }
    else {
        prompt("Congratsd Your Registration completed")
        document.getElementById("fname").value = "";
        document.getElementById("lname").value = "";
        document.getElementById("email").value = "";
        document.getElementById("password").value = "";
    }

})
