export function GET() {
    return new Response('Hello, Next.js!')
}

export const POST = async (request: Request) => {
    // return new Response('POST request received')

    const body = await request.json()
    console.log(body)
    return Response.json({ message: 'POST request received' })
}

//new Response() is used to respond a text
//Response.json() is a new way to return a JSON response