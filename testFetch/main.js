import { getPeople } from './server/getPeople.js';
import { getData } from './server/getData.js';
import { getPlanet } from './server/getPlanets.js';
import { getFilms } from './server/getFilms.js';


const menu = document.querySelector('.menu');
const url = 'https://swapi.dev/api/';

async function getBtn() {
  const data = await getData(url);
  const people = document.querySelector('.people')

  for (let obj in data) {
    const newBtn = document.createElement('button');
    newBtn.classList.add('menuBtn');
    newBtn.setAttribute('value', data[obj])
    newBtn.textContent = obj;

    menu.appendChild(newBtn);
  }


  menu.addEventListener('click', event => {
    const target = event.target;
    switch (target.textContent) {
      case 'people':
        getPeople(`${url}${target.textContent}/`);
        break;
      case 'planets':
        getPlanet(`${url}${target.textContent}/`);
        break;
      case 'films':
        getFilms(`${url}${target.textContent}/`)
        break;
    }

  })

}


getBtn();