const WHATSAPP_NUMBER = "62895344548458"; // Ganti dengan nomor WhatsApp kamu. Format: 62 + nomor tanpa 0.

const products = [
  {
    id: 1,
    name: "Keripik Singkong Pedas",
    category: "makanan",
    seller: "UMKM Mak Sari",
    price: 15000,
    emoji: "🍠",
    desc: "Renyah, pedas gurih, cocok untuk camilan dan oleh-oleh desa."
  },
  {
    id: 2,
    name: "Madu Hutan Desa",
    category: "pertanian",
    seller: "Tani Madu Lestari",
    price: 65000,
    emoji: "🍯",
    desc: "Madu asli dari peternak lokal, dikemas rapi dan siap kirim."
  },
  {
    id: 3,
    name: "Kopi Robusta Lokal",
    category: "pertanian",
    seller: "Kopi Bukit Hijau",
    price: 38000,
    emoji: "☕",
    desc: "Aroma kuat, rasa khas, diproses dari biji kopi pilihan desa."
  },
  {
    id: 4,
    name: "Anyaman Bambu Mini",
    category: "kerajinan",
    seller: "Kriya Desa",
    price: 25000,
    emoji: "🧺",
    desc: "Kerajinan tangan lokal untuk dekorasi rumah dan souvenir."
  },
  {
    id: 5,
    name: "Gula Aren Organik",
    category: "pertanian",
    seller: "Aren Murni",
    price: 22000,
    emoji: "🟤",
    desc: "Gula aren alami untuk minuman, kue, dan kebutuhan dapur."
  },
  {
    id: 6,
    name: "Sambal Kemasan Rumahan",
    category: "makanan",
    seller: "Dapur Ndeso",
    price: 18000,
    emoji: "🌶️",
    desc: "Sambal pedas khas rumahan, cocok untuk lauk harian."
  },
  {
    id: 7,
    name: "Tas Rajut Lokal",
    category: "kerajinan",
    seller: "Rajut Kreatif Ibu",
    price: 55000,
    emoji: "👜",
    desc: "Tas rajut handmade, unik, ringan, dan cocok untuk hadiah."
  },
  {
    id: 8,
    name: "Hampers Produk Desa",
    category: "hampers",
    seller: "Lumbung Desa Sriwangi",
    price: 125000,
    emoji: "🎁",
    desc: "Paket oleh-oleh berisi beberapa produk UMKM pilihan."
  }
];

let cart = [];

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const cartButton = document.getElementById("cartButton");
const cartPanel = document.getElementById("cartPanel");
const closeCart = document.getElementById("closeCart");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const checkoutButton = document.getElementById("checkoutButton");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function rupiah(number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(number);
}

function renderProducts() {
  const keyword = searchInput.value.toLowerCase();
  const category = categoryFilter.value;

  const filtered = products.filter((product) => {
    const matchKeyword =
      product.name.toLowerCase().includes(keyword) ||
      product.seller.toLowerCase().includes(keyword) ||
      product.desc.toLowerCase().includes(keyword);
    const matchCategory = category === "all" || product.category === category;
    return matchKeyword && matchCategory;
  });

  productGrid.innerHTML = filtered.map((product) => `
    <article class="product-card">
      <div class="product-image">${product.emoji}</div>
      <div class="product-info">
        <div class="product-meta">
          <span>${product.seller}</span>
          <span>${product.category}</span>
        </div>
        <h3>${product.name}</h3>
        <p>${product.desc}</p>
        <div class="price">${rupiah(product.price)}</div>
        <button class="btn primary full" onclick="addToCart(${product.id})">Tambah ke Keranjang</button>
      </div>
    </article>
  `).join("");

  if (filtered.length === 0) {
    productGrid.innerHTML = `<p>Tidak ada produk yang cocok dengan pencarian.</p>`;
  }
}

function addToCart(id) {
  const product = products.find((item) => item.id === id);
  const existing = cart.find((item) => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  renderCart();
  cartPanel.classList.add("open");
}

function removeFromCart(id) {
  cart = cart.filter((item) => item.id !== id);
  renderCart();
}

function renderCart() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  cartCount.textContent = totalQty;
  cartTotal.textContent = rupiah(totalPrice);

  if (cart.length === 0) {
    cartItems.innerHTML = `<p>Keranjang masih kosong.</p>`;
  } else {
    cartItems.innerHTML = cart.map((item) => `
      <div class="cart-item">
        <div>
          <strong>${item.name}</strong>
          <p>${item.qty} × ${rupiah(item.price)}</p>
        </div>
        <button onclick="removeFromCart(${item.id})">Hapus</button>
      </div>
    `).join("");
  }

  const orderText = cart.length
    ? `Halo Lumbung Desa Sriwangi, saya ingin memesan:\n\n${cart.map((item) => `- ${item.name} (${item.qty}x) = ${rupiah(item.price * item.qty)}`).join("\n")}\n\nTotal: ${rupiah(totalPrice)}`
    : "Halo Lumbung Desa Sriwangi, saya ingin bertanya tentang produk UMKM desa.";

  checkoutButton.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(orderText)}`;
  document.getElementById("whatsappCta").href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Halo Lumbung Desa Sriwangi, saya ingin bertanya tentang kerja sama UMKM desa.")}`;
}

searchInput.addEventListener("input", renderProducts);
categoryFilter.addEventListener("change", renderProducts);
cartButton.addEventListener("click", () => cartPanel.classList.add("open"));
closeCart.addEventListener("click", () => cartPanel.classList.remove("open"));

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

document.getElementById("umkmForm").addEventListener("submit", (event) => {
  event.preventDefault();

  const business = document.getElementById("businessName").value;
  const product = document.getElementById("productName").value;
  const category = document.getElementById("productCategory").value;
  const price = document.getElementById("productPrice").value;

  const result = document.getElementById("formResult");
  result.style.display = "block";
  result.innerHTML = `
    <strong>Simulasi katalog berhasil dibuat.</strong><br>
    UMKM: ${business}<br>
    Produk: ${product}<br>
    Kategori: ${category}<br>
    Harga: ${rupiah(Number(price))}<br>
    Status: Siap dikurasi admin Lumbung Desa Sriwangi.
  `;
});

document.getElementById("generateCopy").addEventListener("click", () => {
  const product = document.getElementById("aiProduct").value.trim() || "Produk Desa";
  const value = document.getElementById("aiValue").value.trim() || "berkualitas dan dibuat oleh UMKM lokal";
  const target = document.getElementById("aiTarget").value.trim() || "pembeli produk lokal";

  document.getElementById("aiOutput").textContent =
`Deskripsi Produk:
${product} adalah produk lokal desa dengan keunggulan ${value}. Produk ini cocok untuk ${target} yang mencari produk berkualitas, unik, dan mendukung ekonomi masyarakat desa.

Caption Promosi:
Yuk dukung UMKM lokal! ${product} hadir dengan kualitas terbaik: ${value}. Cocok untuk ${target}. Pesan sekarang melalui Lumbung Desa Sriwangi dan bantu produk desa naik kelas.`;
});

renderProducts();
renderCart();
