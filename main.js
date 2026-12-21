async function CreateAccount(Username, Password) {
    response = await fetch("/api/v1/createaccount.js",{
        method: "POST",
        body: JSON.stringify({"username": Username, "password": Password})
    })
    if (!response.ok) {
        return false
    }
}

async function Login(Username, Password) {
    response = await fetch("/api/v1/login.js",{
        method: "POST",
        body: JSON.stringify({"username": Username, "password": Password})
    })
    if (!response.ok) {
        return false
    }
    verifkey = await response.json()
    verifkey = verifkey.body
    document.cookie = "do-not-share="+verifkey+";"
}