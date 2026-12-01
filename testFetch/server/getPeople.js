import { getData } from "./getData.js";

export async function getPeople(url) {
  const data = await getData(url);
  const people = document.querySelector('.people')
  const arr = data.results;
  const list = document.createElement('ul');
  list.classList.add('ulPeople');

  arr.forEach(item => {
    const person = createPerson(item)
    console.log(person);

    list.appendChild(person);
  })

  return people.appendChild(list);
}


function createPerson(item) {
  const items = document.createElement('li');
  const title = document.createElement(`h6`);

  const eyeColor = createInfo(`Цвет глаз: ${item.eye_color}`, 'ulPeopleEyeColor')
  const gender = createInfo(`Пол: ${item.gender}`, 'ulPeopleGender')
  const hairColor = createInfo(`Цвет волос: ${item.hair_color}`, 'ulPeopleHeirColor')
  const height = createInfo(`Рост: ${item.height}`, 'ulPeopleHeight')
  const mass = createInfo(`Вес: ${item.mass}`, 'ulPeopleMass')
  const homeworld = createInfo()
  getHomeworld(homeworld, item.homeworld)


  items.classList.add('ulPeopleItem');
  title.classList.add('ulPeopleTitle');

  title.textContent = `Имя: ${item.name}`;

  items.appendChild(title);
  items.appendChild(eyeColor)
  items.appendChild(gender)
  items.appendChild(hairColor)
  items.appendChild(height)
  items.appendChild(mass)
  items.appendChild(homeworld)

  return items;
}

function createInfo(text, className) {
  const element = document.createElement('p');

  element.classList.add(className);
  element.textContent = text;

  return element
}

async function getHomeworld(tag, url) {
  const data = await getData(url);

  return tag.textContent = `Родом с ${data.name}`
}
