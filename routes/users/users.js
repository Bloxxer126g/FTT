// users.js

const searchParams = new URLSearchParams(window.location.search)
const id = searchParams.get("id")

async function DisplayInfo() {
    response = await fetch("/api/v1/idtousername.js?id="+id, {
        method: "GET",
    })
    if (!response.ok) {
        console.log(await response.body())
        // location.href = "/routes/users?id=1"
    }
}

if (id != null) {
    console.log(id)
    DisplayInfo()
} else {
    location.href = "/routes/users?id=1"
}