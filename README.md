# 🧠 Indian Recipe Generator + Pantry Tracker + Weekly Meal Planner

This full-stack MERN (MongoDB, Express, React, Node.js) project helps users:
- Track their **pantry ingredients**
- Match Indian recipes based on available ingredients or favorites
- Save and view **weekly meal plans** using pantry/favorites
- Mark recipes as ❤️ favorites
- View ingredient lists and instructions for each recipe

## 🔧 Features

### Pantry Manager
- Add/remove ingredients
- Clear all items
- Ingredients are persisted in MongoDB

### Recipe Matcher
- Suggests recipes based on pantry items using partial match scoring
- View full recipe with image, ingredients, and steps

### Favorites
- Save recipes as favorites
- View and manage favorite recipes

### Weekly Meal Planner
- Generate weekly plans using pantry or favorite recipes
- Save meal plans with from–to date
- View saved plans with full recipe details per day

## 📦 Tech Stack

- **Frontend**: React, TailwindCSS, React Router
- **Backend**: Node.js, Express.js, Mongoose
- **Database**: MongoDB
- **Data Source**: Static JSON of Indian recipes

## 📁 Folder Structure

```
server/
  └── models/
  └── routes/
  └── data/recipes.json
  └── index.js

client/
  └── components/
  └── pages/
  └── App.jsx
  └── main.jsx
```

## 🚀 Setup Instructions

### 1. Backend Setup

```bash
cd server
npm install
npm start  # runs on http://localhost:5000
```

### 2. Frontend Setup

```bash
cd client
npm install
npm run dev  # runs on http://localhost:3000
```

Ensure MongoDB is running locally or provide a remote URI in `.env`

## 🔗 API Endpoints

- `GET /api/pantry` – fetch pantry items
- `POST /api/pantry` – add ingredient
- `DELETE /api/pantry/:id` – remove ingredient
- `DELETE /api/pantry/clear` – clear all

- `POST /api/favorites` – add favorite
- `GET /api/favorites` – list favorites
- `DELETE /api/favorites/:id` – remove favorite

- `POST /api/meal-plan` – generate weekly plan
- `POST /api/meal-plan/save` – save a weekly plan
- `GET /api/meal-plan/saved` – view saved plans

## 🙏 Credits

Recipe data sourced from [Kaggle Indian Recipes Dataset](https://www.kaggle.com/datasets)

---

Built with ❤️ for Indian food lovers.