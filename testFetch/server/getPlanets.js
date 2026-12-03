import { getData } from "./getData.js";
import { createInfo } from "./getPeople.js";

export async function getPlanet(url) {
  const data = await getData(url);
  const result = data.results;
  const list = document.createElement('ul');
  const planets = document.querySelector('.planets');

  list.classList.add('ulPlanets')

  result.forEach(item => {
    const planets = createPlanets(item);

    list.appendChild(planets);

  })

  planets.appendChild(list)

}


function createPlanets(item) {
  const title = document.createElement('h6');
  const items = document.createElement('li');

  const climate = createInfo(`Климат: ${item.climate}`, 'listItemSub');
  const diameter = createInfo(`Диаметр планеты: ${item.diameter}`, 'listItemSub');
  const gravity = createInfo(` Гравитаци: ${item.gravity}`, 'listItemSub');
  const orbitalPeriod = createInfo(`Орбитальный период: ${item.orbital_period}`, 'listItemSub')
  const population = createInfo(`Популяция: ${item.population}`)
  const rotationPeriod = createInfo(`Период дня: ${item.rotation_period}`, 'listItemSub')
  const surfaceWater = createInfo(`Водоймы: ${item.surface_water}`, 'listItemSub')

  title.textContent = `Название планеты: ${item.name}`;
  title.classList.add('ulPlanetsItemTitle')

  items.classList.add('ulPlanetsItem');

  items.appendChild(title)
  items.appendChild(climate)
  items.appendChild(diameter)
  items.appendChild(gravity)
  items.appendChild(orbitalPeriod)
  items.appendChild(population)
  items.appendChild(rotationPeriod)
  items.appendChild(surfaceWater)

  return items;

}