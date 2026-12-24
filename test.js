const $ = (id) => document.getElementById(id);
const cls = {
  "Festival du Film": "culture",
  "Tournoi de Jeux": "sport",
  "Concert Live": "musique",
};

let data = JSON.parse(localStorage.getItem("data")) || [];

function render() {
  const q = $("search").value.toLowerCase();
  const list = data.filter((p) => p.nom.toLowerCase().includes(q));

  localStorage.setItem("data", JSON.stringify(data));
  $("total").textContent = data.length;
  $("list").replaceChildren();

  list.forEach((p, i) => {
    const row = $("list").insertRow();
    row.innerHTML = `
      <td>${i + 1}</td>
      <td></td>
      <td>${p.age}</td>
      <td><span class="badge ${cls[p.activite]}">${p.activite}</span></td>
      <td>${p.date}</td>
<td><button class="delete"><i class="fa-solid fa-trash"></i> Supprimer</button></td>    `;
    row.cells[1].textContent = p.nom;
    row.querySelector("button").onclick = () => {
      data = data.filter((x) => x !== p);
      render();
    };
  });
}

$("form").onsubmit = (e) => {
  e.preventDefault();
  data.push({
    nom: $("nom").value,
    age: $("age").value,
    activite: $("activite").value,
    date: new Date().toLocaleString("fr-FR"),
  });
  e.target.reset();
  render();
};

$("search").oninput = render;
render();
