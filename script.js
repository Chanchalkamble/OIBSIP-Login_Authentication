function register(){
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let msg = document.getElementById("msg");

    
        if(email === "" || password === "") {
            msg.textContent = "Please enter Email and password!";
            return;
        }

         if(localStorage.getItem(email)) {
            msg.textContent = "Email already exists!";
        } else {
            localStorage.setItem(email, password);
            msg.style.color = "green";
            msg.textContent = "Registration successful! You can login now.";
        }
}

function login(){
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let msg = document.getElementById("msg");

    
        if(email === "" || password === "") {
            msg.textContent = "Please enter Email and password!";
            return;
        }

        
        let storedPassword = localStorage.getItem(email);
        if(storedPassword === null) {
            msg.style.color = "red";
        msg = "email does not exist. Please register!";
        } else if(storedPassword === password) {
            // Successful login
            document.getElementById('auth-container').style.display = "none";
            document.getElementById('secure-page').style.display = "block";
        } else {
            msg.style.color = "red";
            msg.textContent = "Incorrect password!";
        }
    }

function logout() {
        document.getElementById('secure-page').style.display = "none";
        document.getElementById('auth-container').style.display = "block";
        document.getElementById('email').value = "";
        document.getElementById('password').value = "";
        document.getElementById('msg').textContent = "";
    }