# 🔍 CampusFinder
### Web-Based Lost & Found System — Holy Angel University
**6AWEB Project | March 2026**
> San Pedro · Macabali · Guiao · Yamzon

---

## 📁 Project Structure

```
campusfinder/
├── backend/          ← Node.js + Express + MongoDB API
│   ├── models/       ← Mongoose schemas
│   ├── routes/       ← API endpoints
│   ├── uploads/      ← Uploaded images (auto-created)
│   ├── server.js     ← Main server file
│   └── .env          ← Environment config
│
└── frontend/         ← Angular 17 SPA
    └── src/app/
        ├── components/
        │   ├── navbar/
        │   ├── home/
        │   ├── browse/
        │   ├── report-lost/
        │   ├── report-found/
        │   └── item-detail/
        ├── models/
        └── services/
```

---

## ✅ Requirements

Make sure these are installed before running:

| Tool | Version | Download |
|------|---------|----------|
| Node.js | v18+ | https://nodejs.org |
| npm | v9+ | (comes with Node) |
| MongoDB | v6+ | https://www.mongodb.com/try/download/community |
| Angular CLI | v17 | `npm install -g @angular/cli` |

---

## 🚀 Setup Instructions

### Step 1 — Install MongoDB
1. Download and install MongoDB Community from https://www.mongodb.com/try/download/community
2. Start MongoDB:
   - **Windows:** MongoDB runs as a service automatically after install
   - **Mac:** `brew services start mongodb-community`
   - **Linux:** `sudo systemctl start mongod`

### Step 2 — Setup the Backend

```bash
cd campusfinder/backend
npm install
```

Edit `.env` if needed (default is fine for local MongoDB):
```
PORT=3000
MONGO_URI=mongodb://localhost:27017/campusfinder
```

Start the backend:
```bash
npm start
```
✅ You should see:
```
✅ Connected to MongoDB
🌱 Sample data seeded
🚀 Server running on http://localhost:3000
```

### Step 3 — Setup the Frontend

Open a **new terminal**:
```bash
cd campusfinder/frontend
npm install
npm start
```
✅ You should see:
```
✔ Compiled successfully.
Local: http://localhost:4200
```

### Step 4 — Open the App

Go to: **http://localhost:4200**

---

## 🌐 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/items` | Get all items (filterable) |
| GET | `/api/items/stats` | Get dashboard stats |
| GET | `/api/items/:id` | Get single item |
| POST | `/api/items` | Create new item (multipart/form-data) |
| PATCH | `/api/items/:id/claim` | Mark item as claimed |
| DELETE | `/api/items/:id` | Delete item |

### Query Parameters for GET /api/items
```
?type=lost           Filter by type (lost/found)
?category=Keys       Filter by category
?location=Library    Filter by location
?status=active       Filter by status (active/claimed)
?search=wallet       Search in title and description
?page=1              Page number
?limit=9             Items per page
```

---

## 📱 Features

- **Home Page** — Hero section, live stats, recent reports
- **Browse Items** — Search, filter by type/category/location/status, pagination
- **Report Lost** — Form with image upload, stored to MongoDB
- **Post Found** — Form with image upload, stored to MongoDB
- **Item Detail** — Full item info, contact the poster, mark as claimed
- **Responsive** — Works on mobile, tablet, and desktop

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Angular 17 (Standalone Components) |
| Backend | Node.js + Express.js |
| Database | MongoDB + Mongoose |
| Styling | Pure CSS (no extra libraries) |
| Icons | Font Awesome 6 |
| Fonts | Google Fonts (Inter) |
| File Upload | Multer |

---

## 💡 Notes

- Sample data is automatically seeded on first run
- Images are stored in `backend/uploads/` folder
- The Angular dev server proxies `/api` calls to `http://localhost:3000`
- For MongoDB Atlas (cloud), replace the MONGO_URI in `.env`

---

*CampusFinder — Making Campus Life Easier, One Item at a Time.*
