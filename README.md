# FMR Angular + NgRx Test

The app simulates a simple user management dashboard. It includes two main screens: a Users List that shows a list of users and allows selecting, editing, adding and deleting users, and a User Orders page that displays the selected user’s orders and allows adding new orders. All data is managed globally via the NgRx Store so that the selected user and their orders remain in sync between screens.

Main features include:
- Add, edit, or delete users.
- Select a user to view and manage their orders.
- Display all orders for the selected user and update total amounts automatically.
- Fully reactive state management using NgRx (actions, reducers, selectors).
- Routing between `/users` and `/orders` pages, with automatic navigation on user selection.

The app is built with Angular 17+ using standalone components, NgRx for state management, RxJS for reactivity, and Vite as the dev server. Styling is implemented with pure CSS. Validation and error feedback are provided when editing users, and the UI uses a modal-based form for a smoother experience.

To run locally:
1. Install dependencies: `npm install`
2. Start the dev server: `ng serve/npx ng serve`
3. Open the browser at `http://localhost:4200`