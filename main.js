// const options = {
//   method: "GET",
//   headers: {
//     accept: "application/json",
//     Authorization:
//       "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiMjY3YjYxMzMwMzliZjNmODdiZWM1OTI5OGZlYjkxMyIsIm5iZiI6MTY3NjM5NjgxOC42MjcsInN1YiI6IjYzZWJjOTEyMWI3Mjk0MDBhYWI0YjI1MiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.06utxga1rsA4qSp20XTrweGZtIWoN3ypho-RYJMWze4",
//   },
// };

// async function getData() {
//   let data = await fetch(
//     "https://api.themoviedb.org/3/movie/now_playing?language=en-US&page=1",
//     options
//   );
//   let parsedata = await data.json();

//   console.log(parsedata);
// }

// getData();

// let wrapper = document.querySelector(`.wrapper`);
// function render(arr) {
//   wrapper.innerHTML = null;

//   for (let i of arr) {
//     let card = document.createElement(`div`);
//     card.setAttribute(`class`, `card`);
//     card.setAttribute(`style`, `width:18rem`);
//     card.innerHTML = `
//         <div class="card-body">
//           <h5 class="card-title">${i.name}</h5>
//           <h6 class="card-subtitle mb-2 text-body-secondary">${i.username}</h6>
//           <p class="card-text">${i.phone}</p>
//           <a href="#" class="card-link">${i.website}</a>
//     `;
//     wrapper.append(card);
//   }
// }
const options = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: "Bearer YOUR_TOKEN_HERE",
  },
};

let wrapper = document.querySelector(".wrapper");

async function getData() {
  let data = await fetch(
    "https://api.themoviedb.org/3/movie/now_playing?language=en-US&page=1",
    options
  );
  let parsedata = await data.json();
  console.log(parsedata);

  render(parsedata.results);
}

getData();

function render(arr) {
  wrapper.innerHTML = "";

  arr.forEach((movie) => {
    let card = document.createElement("div");
    card.setAttribute("class", "card");
    card.style.width = "18rem";

    card.innerHTML = `
      <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" class="card-img-top">
      <div class="card-body">
        <h5 class="card-title">${movie.title}</h5>
        <p class="card-text">${movie.overview}</p>
      </div>
    `;
    wrapper.append(card);
  });
}
