# 1. UI & Mock Data

- As a user, I want to see a clear heading at the top of the page that says "Catan Map Generator".

- As a user, I want a "Generate Map" button that is prominently displayed so I can easily create a new board.

- As a user, I want to see a placeholder for the map in the center of the page, so I know where the board will appear.

- As a developer, I need to create the basic React components for the Header, Map (with placeholder content), and a Button to fulfill the initial UI requirements.

# 2. Map Generation Logic & Integration

- As a user, I want the app to display a full Catan board when I click the "Generate Map" button.

- As a user, I want the terrain types and numbers on the map to be randomized each time I generate it.

- As a developer, I need to create a generateMap function that creates a data structure representing the 19 hexes, including their terrain types and numbers.

- As a developer, I need to ensure that the generateMap function enforces the rule that no "6" and "8" number tokens are adjacent to each other.

- As a developer, I need to pass the data from the generateMap function to the Map component so it can render the correct hexes and numbers.

# 3. Offline Functionality (Service Worker)

- As a user, I want to be able to use the app even when I don't have an internet connection.

- As a developer, I need to register a Service Worker in the application to intercept network requests.

- As a developer, I need to configure the Service Worker to cache all the necessary application assets (HTML, CSS, JS, images) so they are available offline.

- As a developer, I need to implement a strategy to serve cached assets first when the app is offline.

# 4. Hosting & Deployment

- As a developer, I want to host the application on a platform like Vercel so that it's accessible to others.

- As a developer, I need to ensure the project is correctly configured for deployment on Vercel.

# 5. Analytics

- As a developer, I want to know if people are using the app and how often the "Generate Map" button is clicked.

- As a developer, I need to add a simple analytics script to the application that tracks key user interactions, such as button clicks.

# 6. SEO & Metadata

The application will include appropriate metadata for search engine optimization and social media sharing. This includes:

- Page Title: A clear and concise title (e.g., "Catan Map Generator | Random Board Creator") to appear in browser tabs and search results.
- Meta Description: A brief, keyword-rich description of the application's purpose to improve search engine visibility and user understanding in search results.
- Open Graph Tags: Essential Open Graph tags (e.g., `og:title`, `og:description`, `og:image`, `og:url`) to ensure proper display when links to the application are shared on social media platforms.
- Favicon: A custom favicon for browser tabs.
