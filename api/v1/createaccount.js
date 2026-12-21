export async function POST(request) {
    request = await request.json()

    const url = "https://qwwxjxsfcomnetognqai.supabase.co/rest/v1/speedrun-users"

    let response

    try {

        response = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "apikey": process.env.API_KEY,
            },
            body: JSON.stringify({ username: request.username, password: request.password }),
        });

        if (!response.ok) {
            let body = await response.text()
            return Response.json({"success": false, "error": body}, {status: response.status})
        }
    } catch (error) {
        return Response.json({"success": false, "error": error}, {status: 500})
    }
    
    response = "success"

    return Response.json({"success": true, "body": response}, {status: 201})
}