# 💬 Real-Time Chat Application (MERN + Socket.io + Zustand)

A **real-time chat application** built with the **MERN stack** (MongoDB, Express, React, Node.js) featuring **Socket.io** for live communication, **Zustand** for state management, and **Tailwind CSS + DaisyUI** for a modern UI.  

---

## 🚀 Features

- 🔐 **User Authentication** – Signup, Login, Secure Sessions  
- 💬 **One-to-One Messaging** – Start private chats instantly  
- ⚡ **Real-Time Communication** – Powered by Socket.io  
- 🟢 **Online/Offline Status** – See who’s online in real time  
- 📂 **Conversation History** – Previous chats are saved  
- 🎨 **Modern UI** – Responsive design with Tailwind + DaisyUI  

---

## 🛠️ Tech Stack

**Frontend:** React, Zustand, Tailwind CSS, DaisyUI  
**Backend:** Node.js, Express.js, MongoDB, Mongoose  
**Real-Time:** Socket.io  
**Other:** Axios, React-Toastify  

---

## 📷 Screenshots

> _Add your app screenshots here_ (login page, chat screen, user sidebar, etc.)

---

## ⚙️ Installation & Setup

Clone the repository and follow the steps:

```bash
# 1️⃣ Clone the repo
git clone https://github.com/your-username/chat-app.git

# 2️⃣ Move into project folder
cd chat-app

# 3️⃣ Install dependencies for backend
cd backend
npm install

# 4️⃣ Install dependencies for frontend
cd ../frontend
npm install

# 5️⃣ Create a .env file (backend) and add:
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000

# 6️⃣ Run the backend server
npm start

# 7️⃣ Run the frontend (in a new terminal)
npm run dev
