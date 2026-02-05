export async function parseJSONBody(req) {
    let body = ''
    for await (const chunk of req) {
        body+= chunk
    }

    try {
        return JSON.parse(body)    
    } catch {
        throw new Error(`invalid JSON format: ${err}`)
    }
}