*********** Login Credantials **********

/* 
username: emilys 
password: emilyspass 
*/


*********** Project Overview By Sandeep Nautiyal **********

I built a React-based e-commerce application using Redux Toolkit to manage global state in a clean and scalable way. The application fetches product data from the DummyJSON API and displays it in a responsive and user-friendly interface.

The Home page shows products in a grid layout with pagination, which helps improve performance by loading products in smaller chunks instead of all at once. I also implemented category-based filtering using a dropdown, allowing users to easily browse products by category. Whenever the category changes, pagination resets to ensure a smooth user experience.

For better usability and performance, I added skeleton loaders while products are being fetched. This improves perceived loading speed and gives the application a more professional look compared to a basic loading spinner.

Each product has a dedicated Product Details page, where users can view detailed information such as the product image, description, price, and related products from the same category. From this page, users can add items to the cart.

The Add to Cart functionality is handled using Redux. When a product is added, the cart state updates globally, and the cart item count is displayed in the navigation bar in real time. If the same product is added again, its quantity increases instead of creating duplicate entries.

I also implemented a Checkout page that displays all items added to the cart along with their quantities and individual prices. The total price is calculated dynamically using Redux state. Users can remove items from the cart or place an order, which clears the cart state.




