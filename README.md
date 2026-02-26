
# 🦠 Corona Analytics Dashboard

A simple multi-page analytics dashboard built using **HTML, CSS, JavaScript, jQuery, Chart.js, and JSON Server**.

This project simulates a real-world COVID-19 analytics system that displays area-wise statistics, vaccination data, and person-level details using a mock REST API.

---

## 🚀 Features

### 📊 Dashboard Page
- Total Corona Cases
- Total Vaccinated Count
- Area-wise Cases (Bar Chart)
- Age Distribution (Pie Chart)
- Responsive Card Layout
- Modern UI with Gradient Theme

### 👥 Persons Page
- List of affected persons
- Age, Disease, Area details
- Vaccination Status Badge (Green/Red)
- Live Search Filter
- Responsive Table Design

---

## 🛠️ Tech Stack

- HTML5
- CSS3 (Responsive + Modern UI)
- JavaScript (ES6)
- jQuery (AJAX)
- Chart.js (Data Visualization)
- JSON Server (Mock Backend API)

---

## 📂 Project Structure

```

corona-analytics/
│
├── db.json
├── index.html
├── persons.html
├── css/
│   └── style.css
├── js/
│   ├── app.js
│   └── persons.js
├── package.json
└── README.md

````

---

## ⚙️ Setup & Installation

### 1️⃣ Install JSON Server

```bash
npm install -g json-server
````

OR (local install recommended)

```bash
npm install json-server
```

---

### 2️⃣ Start Backend Server

```bash
json-server --watch db.json --port 3000
```

Server runs at:

```
http://localhost:3000
```

---

### 3️⃣ Open Frontend

Open:

```
index.html
```

in your browser.

---

## 📡 API Endpoints

| Method | Endpoint | Description               |
| ------ | -------- | ------------------------- |
| GET    | /areas   | Get area-wise corona data |
| GET    | /persons | Get persons data          |

Example:

```
http://localhost:3000/areas
http://localhost:3000/persons
```

---

## 📊 Analytics Included

* Total case calculation
* Vaccination summary
* Area comparison
* Age-group distribution
* Search filtering
* Dynamic table rendering

---

## 🎨 UI Highlights

* Gradient Navigation Bar
* Card-based Dashboard
* Soft Shadows & Hover Effects
* Responsive Grid Layout
* Color-coded Vaccination Status
* Mobile Friendly Design

---

## 💡 Future Improvements

* Add CRUD operations (Add/Edit/Delete Person)
* Pagination
* Sorting by columns
* Area filtering
* Dark mode toggle
* Authentication page
* Export to CSV

---

## 🎯 Purpose of This Project

This project is created for:

* Learning frontend + mock backend integration
* Understanding REST API usage
* Practicing dashboard UI design
* Portfolio demonstration
* Interview preparation (Full Stack Basics)

---

## 📸 Preview

Dashboard:

* Summary cards
* Bar & Pie charts

Persons Page:

* Searchable responsive table
* Vaccination badge indicators

---

## 👨‍💻 Author

Kaushal Kishor
Full Stack Developer
kkdevportal@gmail.com

---

