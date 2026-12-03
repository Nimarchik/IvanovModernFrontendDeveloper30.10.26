import { getData } from "./getData.js";
import { createInfo } from "./getPeople.js";


export async function getFilms(url) {
  const data = await getData(url);
  const results = data.results
  const list = document.createElement('ul')
  const films = document.querySelector('.films')

  list.classList.add('ulPlanets')

  console.log(results);

  results.forEach(item => {
    const films = createFilms(item);

    list.appendChild(films);
  })
  films.appendChild(list)
}

function createFilms(item) {
  const items = document.createElement('li')
  const title = document.createElement('h6');

  title.textContent = item.title;
  title.classList.add('ulPlanetsItemTitle')


  const openingCrawl = createInfo(`Опенинг: ${item.opening_crawl}`, 'listItemSub')
  const producer = createInfo(`Продюсер: ${item.producer}`, 'listItemSub')
  const director = createInfo(`Директор: ${item.director}`, 'listItemSub')

  items.appendChild(title)
  items.appendChild(openingCrawl)
  items.appendChild(producer)
  items.appendChild(director)

  return items


}