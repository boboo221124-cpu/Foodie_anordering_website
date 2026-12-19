/* =====================================================
   products.js – all product data lives here.
   To add a new food item, copy one object and change it.
   ===================================================== */

// Builds an Unsplash image link from a photo id.
// If an image cannot load, main.js shows images/placeholder.svg instead.
function unsplash(photoId) {
  return "https://images.unsplash.com/photo-" + photoId + "?auto=format&fit=crop&w=600&q=70";
}

// Category names must match the "category" value of each product.
const CATEGORIES = [
  { name: "Burgers",  icon: "fa-burger" },
  { name: "Pizza",    icon: "fa-pizza-slice" },
  { name: "Chicken",  icon: "fa-drumstick-bite" },
  { name: "Noodles",  icon: "fa-bowl-food" },
  { name: "Rice",     icon: "fa-bowl-rice" },
  { name: "Drinks",   icon: "fa-martini-glass-citrus" }
];

// "popular: true" products appear in the Popular section on the homepage.
const PRODUCTS = [
  // ----- Burgers -----
  { id: 1,  name: "Classic Cheeseburger", category: "Burgers", description: "Beef patty, cheddar, lettuce, tomato and house sauce.", price: 6.99, image: unsplash("1568901346375-23c9450c58cd"), rating: 4.7, popular: true },
  { id: 2,  name: "Double Bacon Burger",  category: "Burgers", description: "Two patties, crispy bacon and smoky BBQ sauce.",       price: 9.49, image: unsplash("1550547660-d9450f859349"),    rating: 4.8, popular: true },
  { id: 3,  name: "Crispy Chicken Burger", category: "Burgers", description: "Golden fried chicken, pickles and creamy mayo.",      price: 7.29, image: unsplash("1571091718767-18b5b1457add"), rating: 4.5, popular: false },

  // ----- Pizza -----
  { id: 4,  name: "Margherita Pizza",     category: "Pizza", description: "Tomato sauce, fresh mozzarella and basil.",              price: 10.99, image: unsplash("1574071318508-1cdbab80d002"), rating: 4.6, popular: true },
  { id: 5,  name: "Pepperoni Pizza",      category: "Pizza", description: "Loaded with spicy pepperoni and melted cheese.",         price: 12.49, image: unsplash("1513104890138-7c749659a591"), rating: 4.8, popular: true },
  { id: 6,  name: "Veggie Supreme Pizza", category: "Pizza", description: "Peppers, mushrooms, olives, onions and sweetcorn.",      price: 11.49, image: unsplash("1565299624946-b28f40a0ae38"), rating: 4.4, popular: false },

  // ----- Chicken -----
  { id: 7,  name: "Fried Chicken (3 pcs)", category: "Chicken", description: "Crunchy, juicy fried chicken with a secret spice mix.", price: 8.49, image: unsplash("1562967914-608f82629710"), rating: 4.7, popular: true },
  { id: 8,  name: "Spicy Chicken Wings",   category: "Chicken", description: "Six wings tossed in a hot chilli glaze.",               price: 7.99, image: unsplash("1567620832903-9fc6debc209f"), rating: 4.6, popular: false },
  { id: 9,  name: "Chicken Nuggets",       category: "Chicken", description: "Ten crispy nuggets with a choice of dipping sauce.",    price: 5.99, image: unsplash("1626082927389-6cd097cdc6ec"), rating: 4.3, popular: false },

  // ----- Noodles -----
  { id: 10, name: "Beef Ramen",            category: "Noodles", description: "Rich broth, tender beef slices, egg and spring onion.", price: 9.99, image: unsplash("1569718212165-3a8278d5f624"), rating: 4.8, popular: true },
  { id: 11, name: "Stir-fried Noodles",    category: "Noodles", description: "Wok-fried noodles with vegetables and soy sauce.",      price: 7.49, image: unsplash("1585032226651-759b368d7246"), rating: 4.5, popular: false },
  { id: 12, name: "Spicy Seafood Noodles", category: "Noodles", description: "Shrimp and squid in a spicy tomato broth.",             price: 10.49, image: unsplash("1612929633738-8fe44f7ec841"), rating: 4.4, popular: false },

  // ----- Rice -----
  { id: 13, name: "Chicken Fried Rice",    category: "Rice", description: "Egg fried rice with chicken, peas and carrots.",           price: 6.99, image: unsplash("1603133872878-684f208fb84b"), rating: 4.6, popular: false },
  { id: 14, name: "Teriyaki Beef Rice Bowl", category: "Rice", description: "Steamed rice topped with teriyaki beef and greens.",     price: 8.99, image: unsplash("1512058564366-18510be2db19"), rating: 4.7, popular: false },
  { id: 15, name: "Veggie Rice Bowl",      category: "Rice", description: "Rice with grilled vegetables, tofu and sesame dressing.",  price: 6.49, image: unsplash("1546069901-ba9599a7e63c"), rating: 4.2, popular: false },

  // ----- Drinks -----
  { id: 16, name: "Iced Lemon Tea",        category: "Drinks", description: "Fresh black tea with lemon, served over ice.",           price: 2.99, image: unsplash("1556679343-c7306c1976bc"), rating: 4.5, popular: false },
  { id: 17, name: "Mango Smoothie",        category: "Drinks", description: "Ripe mango blended with yogurt and ice.",                price: 4.49, image: unsplash("1553530666-ba11a7da3888"), rating: 4.8, popular: true },
  { id: 18, name: "Sparkling Cola",        category: "Drinks", description: "Ice-cold cola in a 500 ml bottle.",                      price: 2.50, image: unsplash("1622483767028-3f66f32aef97"), rating: 4.1, popular: false }
];
