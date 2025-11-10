#  Movie Reviews 

A full-stack movie review app built with **React**, **Express**, and **MongoDB Atlas**. Users can browse movies and submit reviews through a clean, responsive interface.

---

## Features

-  **Secure Login** using JWT authentication to protect user sessions  
-  **MongoDB Atlas Integration** for cloud-based data storage and scalability  
-  **User Profile Page** where users can edit their personal info and reviews  
-  **Favorites List** to save preferred movies  
-  **Watchlist** to keep track of movies to watch later  
-  **Comment System** with user name and timestamp displayed under each movie  
-  **Movie Listing** with responsive UI for browsing available titles  
-  **Add Movie Reviews** with rating and description  
-  **Environment Configuration** using `.env` files for local development  

---

## 🖼️ Screenshots

### Landing Page
![Landing Page](screenshots/landing.png)

### Home Page
![Home Page - Grid View](screenshots/home-1.png)  
![Home Page - Scroll View](screenshots/home-2.png)

### Movie Details Page
![Movie Details - Info](screenshots/details-1.png)  
![Movie Details - Comments](screenshots/details-2.png)

### Profile Page
![Profile Page - Info](screenshots/profile-1.png)  
![Profile Page - Reviews](screenshots/profile-2.png)

---

## 🛠 Tech Stack

- **Frontend**: React, Axios
- **Backend**: Node.js, Express
- **Database**: MongoDB 
- **Authentication**: JWT
- **Environment Management**: dotenv

---

##  Local Setup

### 1. Clone the repository

```bash
git clone https://github.com/noura/movie-reviews-app.git
cd movie-reviews-app
```

### 2. Install dependencies

#### Backend

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend server:

```bash
node server.js
```

#### Frontend

```bash
npm install
```


Start the React app:

```bash
npm start
```

---

## 📁 Project Structure

```
movie-reviews/
├── backend/
│   ├── controllers/
|   ├── middleware/
|   ├── models/
│   ├── routes/
│   ├── .env
|   ├── db.js
│   └── server.js
├── src/
│   ├── Components/
│   ├── App.js
│   └── index.js
└── README.md
```

---

## 👩‍💻 Developer

**Noura Abdulelah Momenah**  
**Full-stack Web & Mobile Developer**  
Specialized in React, Express, MongoDB, and Flutter  
UI/UX Strategist & Interface Architect  
GitHub: [@Nora-abdulelah](https://github.com/Nora-Abdulelah)