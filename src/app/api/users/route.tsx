export function GET() {
    return new Response('Hello, This is from users Next.js!')
}

export const POST = async (request: Request) => {
    const body = await request.json()
    console.log(body)
    return Response.json({ message: 'POST request received' })
}