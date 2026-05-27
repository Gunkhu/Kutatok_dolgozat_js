/*
* File: volcano.js
* Author: Csorba Péter
* Copyright: 2026, Csorba Péter
* Group: Szoft I/N
* Date: 2026-05-27
* Github: https://github.com/Gunkhu
* Licenc: GNU GPL
*/
const url = 'http://localhost:8000/api/researchers'

async function getResearchers(){
    const response = await fetch(url)
    const result = await response.json()

    console.log(result)

    return result.data    
}

export {getResearchers}