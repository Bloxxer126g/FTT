export async function GET(request) {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get("id")

    if (!id) {
        return Response.json(
            { success: false, error: "Missing 'id' query parameter" },
            { status: 400 }
        )
    }

    const url = new URL("https://qwwxjxsfcomnetognqai.supabase.co/rest/v1/speedrun-users")
    url.searchParams.set("select", "username")
    url.searchParams.set("id", `eq.${id}`)

    let response

    try {
        response = await fetch(url, {
            method: "GET",
            headers: {
                "apikey": process.env.API_KEY,
                "Authorization": `Bearer ${process.env.API_KEY}`,
            },
        })

        if (!response.ok) {
            const body = await response.text()
            console.log("response.notok")
            return Response.json({ success: false, error: body }, { status: response.status })
        }
    } catch (error) {
        return Response.json({ success: false, error: error.message }, { status: 500 })
    }

    const rows = await response.json()

    if (rows.length === 0) {
        return Response.json({ success: false, error: "User not found" }, { status: 404 })
    }

    return Response.json({ success: true, id: rows[0].id }, { status: 200 })
}