console.log(document);
console.log("IL FOGLIO JS FUNZIONA");

const toDoList = function (e) {
  e.preventDefault();
  console.log("oggetto evento", e);
  const input = document.getElementsByTagName("input")[0];
  console.log(input);
  input.value;
  console.log("ecco i tuoi dati");

  const card = document.createElement("section");
  card.classList.add("delete");

  const addP = document.createElement("p");
  addP.innerText = `${input.value}`;
  card.appendChild(addP);

  const section = document.getElementsByTagName("main")[0];
  section.appendChild(card);

  const deleteButton = document.createElement("button");
  deleteButton.innerText = "Elimina";
  deleteButton.classList.add("secondButton");
  deleteButton.addEventListener("click", function () {
    card.remove();
  });
  card.appendChild(deleteButton);

  form.reset();
};

const form = document.getElementsByTagName("form")[0];
console.log(form);
form.addEventListener("submit", toDoList);
