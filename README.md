#  Movie Reviews 

A full-stack movie review app built with **React**, **Express**, and **MongoDB Atlas**. Users can browse movies and submit reviews through a clean, responsive interface.

---

## Features

- View a list of movies
- Add new movie reviews
- Secure backend with JWT authentication
- Cloud database via MongoDB Atlas
- Local development with environment variables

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