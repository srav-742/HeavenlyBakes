//! Filter Functionality
function filterItems(category) {
  let cards = document.querySelectorAll(".card")
  let buttons = document.querySelectorAll("#filter_btns>button")

  cards.forEach((card) => {
    if (category == "all") {
      card.style.display = "flex"
    } else {
      if (card.classList.contains(category)) {
        card.style.display = "flex"
      } else {
        card.style.display = "none"
      }
    }
  })

  buttons.forEach((btn) => btn.classList.remove("active"))
  event.target.classList.add("active")
}

//! Add To Cart Functionality
let cart = []
let cards = document.querySelectorAll(".card")

cards.forEach((card) => {
  let name = card.querySelector(".card_one>.card_info>h2").innerText
  let price = Number(
    card.querySelector(".card_one>.card_info>p").innerText
      .replace("₹", "")
      .replace("/-", "")
  )
  let quantity = card.querySelector(".card_two>.card_quantity>.quantity")

  // plus
  let plusBtn = card.querySelector(".plus")
  plusBtn.addEventListener("click", () => {
    quantity.innerText = Number(quantity.innerText) + 1
  })

  // minus
  let minusBtn = card.querySelector(".minus")
  minusBtn.addEventListener("click", () => {
    let current = Number(quantity.innerText)
    if (current > 0) quantity.innerText = current - 1
  })

  // add to cart (button inside aside)
  let addBtn = card.querySelector(".addToCart")
  addBtn.addEventListener("click", () => {
    let qty = Number(quantity.innerText)
    if (qty > 0) {
      let existingItem = cart.find((item) => item.name == name)
      if (existingItem) {
        existingItem.qty += qty
      } else {
        cart.push({ name, qty, price })
        // ✅ style the button itself
        addBtn.style.background = "blue"
        addBtn.style.color = "white"
        addBtn.innerText = "Added ✓"
      }
      updateCart()
    } else {
      alert("PLEASE ADD MIN OF 1 ITEM")
    }
  })
})

//! Update Cart Functionality
function updateCart() {
  let totalQty = 0
  let totalPrice = 0

  cart.forEach((item) => {
    totalQty += item.qty
    totalPrice += item.price * item.qty
  })

  let cart_qty = document.getElementById("cart_quantity")
  let cart_price = document.getElementById("cart_price")

  cart_qty.innerText = totalQty
  cart_price.innerText = `₹${totalPrice.toFixed(2)}`

  let sidebar_items = document.querySelector("#sidebar_items")
  sidebar_items.innerHTML = ""

  cart.forEach((item, index) => {
    let div = document.createElement("div")
    div.classList.add("items_info")
    div.innerHTML = `
      <h1>${item.name}</h1>
      <p>Quantity: ${item.qty}</p>
      <h2>Price: ₹${(item.price * item.qty).toFixed(2)}</h2>
      <button class="remove-btn" onclick="removeItem(${index})">Remove</button>
      <hr>
    `
    sidebar_items.appendChild(div)
  })

  // ✅ Buy Now button (only once)
  if (cart.length > 0) {
    let buyBtn = document.createElement("button")
    buyBtn.innerText = "Buy Now"
    buyBtn.style.background = "orange"
    buyBtn.style.color = "white"
    buyBtn.style.padding = "10px"
    buyBtn.style.marginTop = "10px"
    buyBtn.style.cursor = "pointer"
    buyBtn.style.border = "none"
    buyBtn.style.borderRadius = "5px"

    buyBtn.onclick = () => {
      // clear cart
      cart = []
      cart_qty.innerText = 0
      cart_price.innerText = "₹0.00"
      updateCart()
      document.getElementById("success_message").style.display = "flex"
    }

    sidebar_items.appendChild(buyBtn)
  }
}

//! Remove Item Functionality
function removeItem(index) {
  cart.splice(index, 1)
  updateCart()
}

//! Sidebar functionality
let cart_icon = document.getElementById("cart_icon")
let sidebar = document.getElementById("sidebar")
cart_icon.addEventListener("click", () => {
  sidebar.style.right = "0px"
})

let close_sidebar = document.getElementById("close_sidebar")
close_sidebar.addEventListener("click", () => {
  sidebar.style.right = "-350px"
})

//! Close Success Overlay
function closeSuccess() {
  document.getElementById("success_message").style.display = "none"
}
