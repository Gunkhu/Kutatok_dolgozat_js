/*
* File: app.js
* Author: Csorba Péter
* Copyright: 2026, Csorba Péter
* Group: Szoft I/N
* Date: 2026-05-27
* Github: https://github.com/Gunkhu
* Licenc: GNU GPL
*/
import * as bootstrap from 'bootstrap'
import 'bootstrap/dist/css/bootstrap.min.css'
import './style.css'
import { getResearchers } from './volcano'

const doc = {
    volcanoBody: document.querySelector('#volcanoBody')
}

const researcherList = await getResearchers();

var rows = ''
researcherList.forEach(researcher => {
    var row = `
    <tr>
        <td>${researcher.id}</td>
        <td>${researcher.full_name}</td>
        <td>${researcher.specialization}</td>
        <td>${researcher.affiliation}</td>
        <td>${researcher.experience_years}</td>
    </tr>
    `
    rows += row
});
doc.volcanoBody.innerHTML = rows
console.log(doc.volcanoBody)