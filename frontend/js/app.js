const list = document.getElementById("product-list");

const categories = [
  {
    name: "Sepatu",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
  },
  {
    name: "Tas",
    image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f"
  },
  {
    name: "Elektronik",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8"
  }
];

function tampilkanKategori() {
  list.innerHTML = "";

  categories.forEach(c => {
    list.innerHTML += `
      <div class="col-md-4">
        <div class="card product-card mb-4" onclick="masukKategori('${c.name}')" style="cursor:pointer;">
          <img src="${c.image}" class="card-img-top">
          <div class="card-body text-center">
            <h4>${c.name}</h4>
          </div>
        </div>
      </div>
    `;
  });
}

function masukKategori(kategori) {
  localStorage.setItem("category", kategori);
  window.location.href = "category.html";
}

tampilkanKategori();