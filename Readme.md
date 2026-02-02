# 📚 Book Management API – Node.js & Express

## 📌 Assignment Overview
This project is a **Book Management REST API** built using **Node.js** and **Express.js**, following a clean **MVC architecture**.  
The purpose of this assignment is to demonstrate backend fundamentals such as routing, controllers, middleware, error handling, and environment configuration.

---

## 🛠 Tech Stack Used
- Node.js
- Express.js
- mongoose
- dotenv
- Nodemon

---

## 📂 Project Structure
``` bash
assignment/
│
├── src/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   └── book.controller.js
│   │
│   ├── models/
│   │   └── Book.js
│   │
│   ├── seed/
│   │   └── seedBooks.js
│   │
│   ├── routes/
│   │   └── book.routes.js
│   │
│   ├── app.js
│   └── server.js
│
├── .env
├── package.json
└── README.md 
```




## ⚙️ How to Run the Project

### Step 1: Clone the Repository
```bash
git clone <repository-url>
cd book_api
```

### Step 2: Install Dependencies 
```bash
npm i express
npm i mongoose 
npm i dotenv
```

### Step 3: Create .env File
Create a .env file in the root directory and add:
```bash
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/books_api
```


### Step 4: Start the Server
```npm run dev```
Server will start at:
```http://localhost:3000```

#### Step 5: Verify MongoDB Collection
Open MongoDB Compass or your MongoDB shell and check whether a new books collection has been created successfully in the database after running the application.

### Step 6: Insert Dummy Data (Optional)
If you want to populate the database with sample book data using the seed file, run the following command:
``` node src/seed/seedbooks.js ```
This script will insert predefined dummy book records into the books collection for testing and development purposes.


## 🔗 API Endpoints
➕ Create a Book
Method: POST
```URL:http://localhost:3000/books```

- 📥 Request Body
All fields are required.
```bash
{
  "name": "Atomic Habits",
  "author": "James Clear",
  "description": "Atomic Habits is a self-help book that focuses on building good habits, breaking bad ones, and mastering the tiny behaviors that lead to remarkable results over time."
}
```

- ✅ Success Response (201 Created)
```bash
{
  "message": "Book created successfully",
  "data": {
    "id": 1,
    "name": "Atomic Habits",
    "author": "James Clear",
    "description": "Atomic Habits is a self-help book that focuses on building good habits, breaking bad ones, and mastering the tiny behaviors that lead to remarkable results over time."
  }
}
```


**🚨 Validation Errors**
: Missing Required Fields
If name, author, or description is missing:
```bash
{
  "message": "Name, Author and Description are required"
}
```

**Description Length Exceeded (2000+ Characters)**:
If the description exceeds 2000 characters, the API will reject the request.

- Example Request (Invalid)
```bash
{
  "name": "Deep Work",
  "author": "Cal Newport",
  "description": "Lorem ipsum dolor sit amet, consectetur adipiscing elit... (2000+ characters)"
}
```

- ❌ Error Response (400 Bad Request)
```bash
{
  "message": "Description must not exceed 2000 characters"
}
```


**📌 Reason:**
To maintain performance, readability, and database optimization, the description field has a maximum limit of 2000 characters.


**📖 Get All Books**
Method: ```GET```
```URL:http://localhost:3000/books```

✅ Success Response (200 OK)
```bash
{
  "message": "Books fetched successfully",
  "data": [
    {
      "id": 1,
      "name": "Atomic Habits",
      "author": "James Clear",
      "description": "Atomic Habits is a self-help book that focuses on building good habits, breaking bad ones, and mastering the tiny behaviors that lead to remarkable results over time."
    }
  ]
}
```

## **🚨 Global Error Handling**
All unexpected errors are handled using a global error handler
API returns consistent JSON error responses
Server-side errors return:
```bash
{
  "message": "Internal Server Error"
}
```


## 🧪 Testing Tool
You can test all APIs using:
```Postman```

📌 Make sure:
Request body is in JSON format
description length ≤ 2000 characters