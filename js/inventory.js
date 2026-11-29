const STORAGE_KEY = "ruhuna_canteen_inventory_v1";
const LOW_STOCK_THRESHOLD = 10;

const DEFAULT_INVENTORY = [
  {
    id: "lunch-special-chicken-fried-rice",
    name: "Chicken Fried Rice + Roast Chicken & Chili Paste",
    category: "Lunch",
    diet: "Non-vegetarian",
    price: 350,
    stock: 20,
    specialNote: "12:00 PM & 12:15 PM Lunch Special"
  },
  {
    id: "chicken-fried-rice",
    name: "Chicken Fried Rice",
    category: "Lunch",
    diet: "Non-vegetarian",
    price: 350,
    stock: 25
  },
  {
    id: "rice-curry-fish",
    name: "Rice & Curry (Fish)",
    category: "Lunch",
    diet: "Non-vegetarian",
    price: 220,
    stock: 18
  },
  {
    id: "rice-curry-veg",
    name: "Rice & Curry (Veg)",
    category: "Lunch",
    diet: "Vegetarian",
    price: 180,
    stock: 15
  },
  {
    id: "string-hoppers",
    name: "String Hoppers",
    category: "Breakfast",
    diet: "Vegetarian",
    price: 150,
    stock: 30
  },
  {
    id: "fish-bun",
    name: "Fish Bun",
    category: "Short Eats",
    diet: "Non-vegetarian",
    price: 80,
    stock: 8
  },
  {
    id: "vegetable-roti",
    name: "Vegetable Roti",
    category: "Short Eats",
    diet: "Vegetarian",
    price: 140,
    stock: 14
  },
  {
    id: "iced-coffee",
    name: "Iced Coffee",
    category: "Beverages",
    diet: "Vegetarian",
    price: 120,
    stock: 12
  },
  {
    id: "plain-tea",
    name: "Plain Tea",
    category: "Beverages",
    diet: "Vegetarian",
    price: 50,
    stock: 40
  }
];

let inventory = loadInventory();
let activeCategory = "All";
let searchQuery = "";

function loadInventory() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (err) {
    console.error("Failed to read inventory from localStorage:", err);
  }
  const copy = structuredClone(DEFAULT_INVENTORY);
  saveInventory(copy);
  return copy;
}

function saveInventory(data = inventory) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (err) {
    console.error("Failed to save inventory to localStorage:", err);
  }
}

function getStockStatus(stock) {
  if (stock <= 0) {
    return { label: "Out of Stock", className: "out", available: false };
  }
  if (stock <= LOW_STOCK_THRESHOLD) {
    return { label: "Low Stock", className: "low", available: true };
  }
  return { label: "Available", className: "available", available: true };
}

function updateSummary() {
  const totalEl = document.getElementById("totalItemsCount");
  const lowEl = document.getElementById("lowStockCount");
  const outEl = document.getElementById("outOfStockCount");

  const lowCount = inventory.filter(
    (item) => item.stock > 0 && item.stock <= LOW_STOCK_THRESHOLD
  ).length;
  const outCount = inventory.filter((item) => item.stock <= 0).length;

  totalEl.textContent = inventory.length;
  lowEl.textContent = lowCount;
  outEl.textContent = outCount;
}

function renderInventory() {
  const tbody = document.getElementById("inventoryTableBody");
  updateSummary();

  const filtered = inventory.filter((item) => {
    const matchesCategory =
      activeCategory === "All" || item.category === activeCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="7" style="text-align:center; color:#6b7280; padding:20px;">
          No matching menu items found.
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = filtered
    .map((item) => {
      const status = getStockStatus(item.stock);
      return `
        <tr>
          <td>
            <strong>${escapeHtml(item.name)}</strong>
            ${item.specialNote ? `<span class="item-sub">${escapeHtml(item.specialNote)}</span>` : ""}
          </td>
          <td>${escapeHtml(item.category)}</td>
          <td>${escapeHtml(item.diet)}</td>
          <td>Rs. ${Number(item.price).toFixed(2)}</td>
          <td><strong>${item.stock}</strong></td>
          <td><span class="badge ${status.className}">${status.label}</span></td>
          <td>
            <div class="stock-controls">
              <button type="button" class="qty-btn" onclick="changeStock('${item.id}', -1)">-1</button>
              <button type="button" class="qty-btn" onclick="changeStock('${item.id}', 1)">+1</button>
              <button type="button" class="qty-btn" onclick="changeStock('${item.id}', 5)">+5</button>
            </div>
          </td>
        </tr>
      `;
    })
    .join("");
}

function changeStock(id, delta) {
  const target = inventory.find((item) => item.id === id);
  if (!target) return;

  target.stock = Math.max(0, Number(target.stock) + delta);
  saveInventory();
  renderInventory();
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

document.addEventListener("DOMContentLoaded", () => {
  renderInventory();

  document.querySelectorAll("#categoryFilters .filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document
        .querySelectorAll("#categoryFilters .filter-btn")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.dataset.category;
      renderInventory();
    });
  });

  document.getElementById("searchInput").addEventListener("input", (e) => {
    searchQuery = e.target.value.trim();
    renderInventory();
  });

  document.getElementById("resetDefaultBtn").addEventListener("click", () => {
    inventory = structuredClone(DEFAULT_INVENTORY);
    saveInventory();
    renderInventory();
  });

  document.getElementById("addItemForm").addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("itemName").value.trim();
    const category = document.getElementById("itemCategory").value;
    const diet = document.getElementById("itemDiet").value;
    const price = Number(document.getElementById("itemPrice").value);
    const stock = Math.max(0, Number(document.getElementById("itemStock").value));

    if (!name) return;

    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    const existing = inventory.find((item) => item.id === slug);
    if (existing) {
      existing.stock += stock;
      existing.price = price;
      existing.category = category;
      existing.diet = diet;
    } else {
      inventory.push({
        id: slug || `item-${Date.now()}`,
        name,
        category,
        diet,
        price,
        stock
      });
    }

    saveInventory();
    renderInventory();
    e.target.reset();
  });
});