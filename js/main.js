let elCountryList = document.querySelector('.country-list');
let elSelect = document.querySelector("select");
let elSearch = document.querySelector("input");

const elModal = document.querySelector(".modal");
const elModalInner = document.querySelector(".modal-inner");

/* ================= MODAL ================= */
function showModal(open = false) {
  if (open) {
    elModal.classList.remove("hidden");
  } else {
    elModal.classList.add("hidden");
    elModalInner.innerHTML = "";
  }
}

elModal.addEventListener("click", () => showModal(false));
elModalInner.addEventListener("click", e => e.stopPropagation());

/* ================= SELECT ================= */
function fillSelect(arr) {
  let regions = [...new Set(arr.map(i => i.region))];
  regions.forEach(region => {
    let opt = document.createElement("option");
    opt.value = region;
    opt.textContent = region;
    elSelect.appendChild(opt);
  });
}
fillSelect(countries);

/* ================= COUNTERS ================= */
let totalLikes = 0;
let totalSaves = 0;

/* ================= RENDER ================= */
function renderCountries(arr, list) {
  list.innerHTML = "";

  arr.forEach(item => {
    let elItem = document.createElement("li");
    elItem.className = "w-[300px] rounded-md bg-gray-800 overflow-hidden";

    elItem.innerHTML = `
      <img class="w-[300px] h-[200px]" src="${item.img}">
      <div class="p-5">
        <p>Country: ${item.name}</p>
        <p>Capital: ${item.capital}</p>
        <p>Population: ${Number(item.population).toLocaleString()}</p>
        <p>Region: ${item.region}</p>

        <div class="flex gap-2 mt-4">
          <button class="like-btn p-3 bg-gray-700 rounded">🤍</button>
          <button class="save-btn p-3 bg-gray-700 rounded">🔖</button>
          <button class="more-btn p-3 bg-gray-700 rounded">More</button>
          <button class="update-btn p-3 bg-green-700 rounded">✏️</button>
          <button class="delete-btn p-3 bg-red-700 rounded">🗑</button>
        </div>
      </div>
    `;

    /* LIKE */
    const likeBtn = elItem.querySelector(".like-btn");
    likeBtn.onclick = () => {
      if (!likeBtn.classList.contains("liked")) {
        likeBtn.classList.add("liked");
        likeBtn.textContent = "❤️";
        totalLikes++;
      } else {
        likeBtn.classList.remove("liked");
        likeBtn.textContent = "🤍";
        totalLikes--;
      }
      document.getElementById("like-count").textContent = totalLikes;
    };

    /* SAVE */
    const saveBtn = elItem.querySelector(".save-btn");
    saveBtn.onclick = () => {
      if (!saveBtn.classList.contains("saved")) {
        saveBtn.classList.add("saved");
        saveBtn.textContent = "✅";
        totalSaves++;
      } else {
        saveBtn.classList.remove("saved");
        saveBtn.textContent = "🔖";
        totalSaves--;
      }
      document.getElementById("save-count").textContent = totalSaves;
    };

    /* MORE */
    elItem.querySelector(".more-btn").onclick = () => handleMore(item);

    /* UPDATE */
    elItem.querySelector(".update-btn").onclick = () => handleUpdate(item);

    /* DELETE */
    elItem.querySelector(".delete-btn").onclick = () => handleDelete(item.id);

    list.appendChild(elItem);
  });
}

renderCountries(countries, elCountryList);

/* ================= MORE ================= */
function handleMore(data) {
  showModal(true);
  elModalInner.innerHTML = `
    <h2 class="text-xl font-bold mb-4 border-b">More information</h2>
    <div class="flex gap-4">
      <img class="w-[300px] h-[200px]" src="${data.img}">
      <div>
        <p>Country: ${data.name}</p>
        <p>Capital: ${data.capital}</p>
        <p>Population: ${data.population}</p>
        <p>Region: ${data.region}</p>
      </div>
    </div>
  `;
}

/* ================= DELETE ================= */
function handleDelete(id) {
  showModal(true);
  elModalInner.innerHTML = `
    <h2 class="text-xl font-bold mb-5 text-center">
      Are you sure to delete?
    </h2>
    <div class="flex gap-4">
      <button onclick="showModal(false)"
        class="w-1/2 p-2 bg-green-600 rounded">Cancel</button>
      <button onclick="confirmDelete(${id})"
        class="w-1/2 p-2 bg-red-600 rounded">Delete</button>
    </div>
  `;
}

function confirmDelete(id) {
  countries = countries.filter(c => c.id !== id);
  renderCountries(countries, elCountryList);
  showModal(false);
}

/* ================= UPDATE ================= */
function handleUpdate(data) {
  showModal(true);
  elModalInner.innerHTML = `
    <form class="update-form space-y-3">
      <input class="w-full p-2 rounded bg-gray-700" name="name" value="${data.name}">
      <input class="w-full p-2 rounded bg-gray-700" name="capital" value="${data.capital}">
      <input class="w-full p-2 rounded bg-gray-700" name="population" value="${data.population}">
      <input class="w-full p-2 rounded bg-gray-700" name="region" value="${data.region}">
      <button class="w-full p-2 bg-green-600 rounded font-bold">Update</button>
    </form>
  `;

  document.querySelector(".update-form").onsubmit = e => {
    e.preventDefault();
    data.name = e.target.name.value;
    data.capital = e.target.capital.value;
    data.population = e.target.population.value;
    data.region = e.target.region.value;

    renderCountries(countries, elCountryList);
    showModal(false);
  };
}

/* ================= FILTERS ================= */
elSearch.addEventListener("input", () => {
  const val = elSearch.value.toLowerCase();
  renderCountries(
    countries.filter(c => c.name.toLowerCase().includes(val)),
    elCountryList
  );
});

elSelect.addEventListener("change", () => {
  const val = elSelect.value;
  renderCountries(
    val === "all" ? countries : countries.filter(c => c.region === val),
    elCountryList
  );
});
