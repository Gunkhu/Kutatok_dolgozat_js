const url = 'http://localhost:8000/api/researchers'

async function getResearchers(){
    const response = await fetch(url)
    const result = await response.json()

    console.log(result)
    
    return result.data    
}

export {getResearchers}