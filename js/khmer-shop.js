// ====> create obj
const menu = [
  {
    id: 1,
    name: "កាហ្វេខ្មែរទឹកដោះគោខាប់",
    category: "កាហ្វេ",
    price: 1.5,
    icon: "☕",
    desc: "កាហ្វេបុរាណខ្មែរ ជាមួយទឹកដោះគោខាប់ក្ដៅផ្អែម",
  },
  {
    id: 2,
    name: "កាហ្វេទឹកកក",
    category: "កាហ្វេ",
    price: 1.25,
    icon: "☕",
    desc: "កាហ្វេខ្មៅត្រជាក់ ស្រស់ស្រាយអារម្មណ៍",
  },
  {
    id: 3,
    name: "Cappuccino",
    category: "កាហ្វេ",
    price: 2.0,
    icon: "☕",
    desc: "កាហ្វេអ៊ីតាលី ជាមួយពពុះទឹកដោះគោស្រទាប់លើ",
  },
  {
    id: 4,
    name: "តែបៃតងទឹកឃ្មុំ",
    category: "តែ",
    price: 1.75,
    icon: "🍵",
    desc: "តែបៃតង ផ្សំជាមួយទឹកឃ្មុំធម្មជាតិឈ្ងុយឆ្ងាញ់",
  },
  {
    id: 5,
    name: "តែក្រូចឆ្មារ",
    category: "តែ",
    price: 1.5,
    icon: "🍋",
    desc: "តែក្រូចឆ្មារត្រជាក់ ជួយបន្សាបភាពនឿយហត់",
  },
  {
    id: 6,
    name: "ទឹកក្រឡុកស្វាយ",
    category: "ទឹកក្រឡុក",
    price: 2.25,
    icon: "🍹",
    desc: "ស្វាយទុំផ្អែមធម្មជាតិ ក្រឡុកជាមួយទឹកដោះគោ",
  },
  {
    id: 7,
    name: "ទឹកក្រឡុកស្ត្រប៊ឺរី",
    category: "ទឹកក្រឡុក",
    price: 2.5,
    icon: "🍓",
    desc: "ផ្លែស្ត្រប៊ឺរីស្រស់ ជូរអែមឆ្ងាញ់ត្រជាក់ចិត្ត",
  },
  {
    id: 8,
    name: "ទឹកក្រឡុកចេក",
    category: "ទឹកក្រឡុក",
    price: 2.0,
    icon: "🍌",
    desc: "ចេកអំបូងទុំល្អ ក្រឡុកជាមួយទឹកដោះគោស្រស់",
  },
];

let shoppingCart = [];
let activeCategoty = "all";
let filterSearch = "";

const menuGrid = document.getElementById("menuGridContainer");
const cartList = document.getElementById("cartListContainer");
const grandTotal = document.getElementById("grandTotalOutput");
const cartCount = document.getElementById("cartCountBadge");
const searchBox = document.getElementById("searchBox");
const filterBox = document.getElementById("filterContainer");

// =====> display data card
function displayMenu() {
  const filterData = menu.filter((item) => {
    const categories =
      activeCategoty === "all" || item.category === activeCategoty;
    const searches = item.name
      .toLocaleLowerCase()
      .includes(filterSearch.toLocaleLowerCase());
    return categories && searches;
  });

  menuGrid.innerHTML = filterData
    .map(
      (item) => `
         <div class="menu-card">
            <div>
                <div class="item-icon">${item.icon}</div>
                <div class="item-category">${item.category}</div>
                <div class="item-title">${item.name}</div>
                <div class="item-desc">${item.desc}</div>
            </div>
            <div class="card-footer">
                <div class="item-price">$${item.price.toFixed(2)}</div>
                <button class="add-to-cart-btn" data-id="${item.id}">+ បន្ថែម</button>
            </div>
        </div>
    
    `,
    )
    .join("");
}

// ======> update status cart
function updateCartUI() {
  cartList.innerHTML = shoppingCart
    .map(
      (item) => `
        <li class="cart-item">
            <div class="cart-item-meta">
                <span>${item.icon}</span>
                <span class="cart-item-name">${item.name}</span>
            </div>
            <div class="cart-qty-actions">
                <button class="qty-btn minus-btn" data-id="${item.id}">-</button>
                <span>${item.quantity}</span>
                <button class="qty-btn plus-btn" data-id="${item.id}">+</button>
            </div>
            <div class="item-total-price">
                $${1 * (item.price * item.quantity).toFixed(2)}
            </div>
            <button class="remove-item-btn" data-id="${item.id}">
                <i class="fa-solid fa-trash fa-fade" style="color: rgb(245, 15, 15);"></i>
            </button>
        </li>
        
        `,
    )
    .join("");

  // =====> overall price
  const overallPrice = shoppingCart.reduce((sum, curr) => {
    return sum + curr.price * curr.quantity * 1;
  }, 0);

  // ====> count item
  const totalItem = shoppingCart.reduce((sum, curr) => {
    return sum + curr.quantity * 1;
  }, 0);

  grandTotal.innerText = `$${overallPrice.toFixed(2)}`;
  cartCount.innerText = totalItem;
}

// ====> menu ui
// 1. add to cart
menuGrid.addEventListener("click", (e) => {
  if (e.target.classList.contains("add-to-cart-btn")) {
    const targetID = parseInt(e.target.dataset.id);
    const cartItem = shoppingCart.find((i) => i.id === targetID);

    if (cartItem) {
      cartItem.quantity++;
    } else {
      const origi = menu.find((p) => p.id === targetID);
      shoppingCart.push({ ...origi, quantity: 1 });
    }
    updateCartUI();
  }
});

// 2. add to display menu
cartList.addEventListener("click", (e) => {
  const btnItem = e.target.closest("button");
  if (!btnItem) return;

  const targetID = parseInt(btnItem.dataset.id);
  const targetItem = shoppingCart.find((i) => i.id === targetID);

  if (btnItem.classList.contains("plus-btn")) {
    targetItem.quantity++;
  } else if (btnItem.classList.contains("minus-btn")) {
    targetItem.quantity--;
    if (targetItem.quantity <= 0) {
      shoppingCart = shoppingCart.filter((i) => i.id !== targetID);
    }
  } else if (btnItem.classList.contains("remove-item-btn")) {
    shoppingCart = shoppingCart.filter((i) => i.id !== targetID);
  }

  updateCartUI();
});

// =====> search item in menu
searchBox.addEventListener("input", (e) => {
  filterSearch = e.target.value;
  displayMenu();
});

// =====> filter item by category
filterBox.addEventListener("click", (e) => {
  const btnFilter = document.querySelectorAll(".filter-btn");

  if (e.target.classList.contains("filter-btn")) {
    btnFilter.forEach((btn) => btn.classList.remove("active"));
    e.target.classList.add("active");
    activeCategoty = e.target.dataset.cat;
    displayMenu();
  }
});

displayMenu();
