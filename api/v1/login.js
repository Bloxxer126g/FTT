export async function POST(request) {
    request = await request.json()
    console.log(request)

    let username = request.username
    let password = request.password

    const url = new URL("https://qwwxjxsfcomnetognqai.supabase.co/rest/v1/speedrun-users")
    url.searchParams.set("select", "password, verifkey")
    url.searchParams.set("username", `eq.${username}`)

    let response

    try {

        response = await fetch(url, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "apikey": process.env.API_KEY,
            },
        });

        if (!response.ok) {
            let body = await response.text()
            return Response.json({"success": false, "error": body}, {status: response.status})
        }
    } catch (error) {
        return Response.json({"success": false, "error": error}, {status: 500})
    }
    
    try {
        response = await response.json()
        response = response[0]
    } catch (error) {
        console.log(error)
        return Response.json({"success": false, "body": "Invalid username"}, {status: 400})
    }

    if (response.password == password) {
        return Response.json({"success": true, "body": response.verifkey}, {status: 200})
    } else {
        return Response.json({"success": false, "body": "Invalid password"}, {status: 400})
    }

}