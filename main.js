let UserID = 1

async function CreateAccount(Username, Password) {
    document.getElementById("status").innerHTML = "creating account"
    response = await fetch("/api/v1/createaccount.js",{
        method: "POST",
        body: JSON.stringify({"username": Username, "password": Password})
    })
    if (!response.ok) {
        document.getElementById("status").innerHTML = "username is already taken or password is too short"
        return false
    }
    document.getElementById("status").innerHTML = "created successfully!"
}

async function Login(Username, Password) {
    document.getElementById("status").innerHTML = "logging in..."
    response = await fetch("/api/v1/login.js",{
        method: "POST",
        body: JSON.stringify({"username": Username, "password": Password})
    })
    if (!response.ok) {
        document.getElementById("status").innerHTML = "invalid credentials"
        return false
    }
    verifkey = await response.json()
    verifkey = verifkey.body
    document.cookie = "do-not-share="+verifkey+";max-age=31536000; path=/"
    document.getElementById("status").innerHTML = "logged in"
}

if (document.cookie.split("=")[0] == "do-not-share") {
    if (document.getElementById("login") != null) {
        document.getElementById("login").style.display = "none"
        document.getElementById("profile").style.display = "block"
    }
}