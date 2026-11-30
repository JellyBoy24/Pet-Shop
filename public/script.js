/*
  script.js, Joel, 28th Nov
*/

/*
 * script.js  (GIVEN TO YOU - do not change the code)
 * YOUR TASK (Step 7):
 *   1. Replace this box with a file header comment (file name, what it does, your name, date).
 *   2. Add a JSDoc comment above EVERY function (what it does, @param, @returns).
 *   3. Add a line comment above every important line, in your own words.
 */

const form = document.getElementById('pet-form');
const tableBody = document.getElementById('pet-table-body');
const message = document.getElementById('message');
const saveButton = document.getElementById('save-button');
const cancelButton = document.getElementById('cancel-button');

let editingId = null;


/**
 * Gets pets from the server api, and displays them in a html table
 * @returns {void}
 */
async function loadPets() {

  // gathers pets from the backend
  const response = await fetch('/api/pets');

  const pets = await response.json();

  tableBody.innerHTML = '';

  // repeats for each pet that was returned in response
  pets.forEach((pet) => {

    // creates the table row
    const row = document.createElement('tr');

    // adds in table data
    row.innerHTML = `
      <td>${pet.name}</td>
      <td>${pet.species}</td>
      <td>${pet.age}</td>
      <td>£${Number(pet.price).toFixed(2)}</td>
      <td>${pet.available ? 'Yes' : 'Sold'}</td>
      <td>
        <button onclick="editPet(${pet.id})">Edit</button>
        <button onclick="deletePet(${pet.id})">Delete</button>
      </td>`;

    // adds row to the tableBody
    tableBody.appendChild(row);
  });
}


/**
 * Collects pet data from html form,
 * sends data to backend, which either
 * adds or updates pets
 * @param {*} event: the form submitting
 * @returns {void}
 */
async function savePet(event) {

  // stops browser refreshing on form submit
  event.preventDefault();

  // collects the pet's information from the form
  const pet = {
    name: document.getElementById('name').value,
    species: document.getElementById('species').value,
    age: Number(document.getElementById('age').value),
    price: Number(document.getElementById('price').value),
    available: document.getElementById('available').checked
  };

  const url = editingId === null ? '/api/pets' : `/api/pets/${editingId}`;
  const method = editingId === null ? 'POST' : 'PUT';

  const response = await fetch(url, {
    method: method, // POST || PUT
    headers: { 'Content-Type': 'application/json' }, // Specifies data format as JSON
    body: JSON.stringify(pet) // Turns JS object into JSON string
  });

  const result = await response.json(); // waits for server response

  // error checking
  if (!response.ok) {
    message.textContent = result.error;
    return;
  }

  message.textContent = editingId === null ? 'Pet added' : 'Pet updated'; // displays based on whichever was carried out
  resetForm(); // clears the form for the next use
  loadPets(); // updates the pet table in the index.html
}

/**
 * Replaces form Information with the pet's info to be edited
 * @param {*} id: the ID of the edited pet
 */
async function editPet(id) {

  // gets response from the backend for a specific pet ID
  const response = await fetch(`/api/pets/${id}`);
  const pet = await response.json();

  // edits the form values to be the pets' info
  document.getElementById('name').value = pet.name;
  document.getElementById('species').value = pet.species;
  document.getElementById('age').value = pet.age;
  document.getElementById('price').value = pet.price;
  document.getElementById('available').checked = pet.available === 1;

  editingId = id; // pet ID used in /api/pets/:id
  saveButton.textContent = 'Update pet'; // updates button text so it makes sense in the context
  cancelButton.hidden = false; // shows cancel button
}

/**
 * 
 * @param {*} id: ID of the pet to be deleted
 * @returns {void}
 */
async function deletePet(id) {

  // confirmation window pops up, if the chosen option is not the confirm, it ends the fucntion
  if (!confirm('Delete this pet?')) return;

  await fetch(`/api/pets/${id}`, { method: 'DELETE' }); // deletes the pet with the ID chosen

  message.textContent = 'Pet deleted';
  loadPets(); // updates the html table
}


/**
 * Clears the form information and sets buttons and variables back to default / null
 */
function resetForm() {
  form.reset();
  editingId = null;
  saveButton.textContent = 'Add pet';
  cancelButton.hidden = true;
}

// adds an event listener which calls the "savePet" function when the form is submitted
form.addEventListener('submit', savePet);

// adds an event listener which calls the "resetForm" function when the form is submitted
cancelButton.addEventListener('click', resetForm);

// Updates the HTML table when user enters the website
loadPets();
