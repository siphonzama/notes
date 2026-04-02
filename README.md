📝 Notes App (Express + EJS)

A simple Notes Web Application built using Node.js, Express, and EJS that allows users to create, view, edit, and delete notes.

This project was built to practice:

RESTful routing
CRUD operations
EJS templating
Express backend development
DOM interaction and UI feedback
🚀 Features
➕ Create new notes
📋 View all notes
✏️ Edit existing notes
🗑️ Delete notes
💬 Success message feedback with fade-out
📦 Clean UI using EJS partials (Header, Navbar, Footer)


🛠️ Tech Stack
Node.js
Express.js
EJS
HTML
CSS
JavaScript


📁 Project Structure
notes-app/
│
├── public/
│   ├── styles.css
│   └── script.js
│
├── views/
│   ├── partials/
│   │   ├── header.ejs
│   │   ├── navbar.ejs
│   │   └── footer.ejs
│   │
│   ├── index.ejs
│   └── view-notes.ejs
│
├── index.js
├── package.json
└── README.md


⚙️ Installation

Clone the repository

git clone https://github.com/Siphonzama/notes-app.git

Navigate into project

cd notes-app

Install dependencies

npm install

Run the server

nodemon index.js

or

node index.js

Open in browser
http://localhost:3000

📡 Routes

Method	Route	Description
GET	/	Home page
GET	/notes	View all notes
POST	/notes	Create new note
POST	/edit/:id	Update note
POST	/delete/:id	Delete note


🧠 What I Learned

How to structure an Express application
How to use EJS partials
RESTful routing principles
Handling form data with Express
Creating dynamic UI with EJS
Implementing CRUD functionality


🔮 Future Improvements

Add database (MongoDB / SQLite)
Add search functionality
Add timestamps for notes
Add categories/tags
Add authentication (login system)


🎯 Project Purpose

This project was built as part of learning full-stack development and practicing backend concepts with Express and EJS.


👨‍💻 Author

Built by Siphosethu L. Nzama
Learning Full-Stack Development 🚀
