# BrandPromotion
Promonet (BrandPromotion) – Full-stack influencer marketing SaaS.  Find and manage promoters (influencers, actors, athletes), run campaigns, track endorsements, and admin-manage the platform.  Backend: Node.js + Express + MongoDB. Simple HTML/JS frontend included for MVP.

# Promonet (brandpromotion) – Influencer Marketing SaaS

Promonet is a full-stack SaaS MVP that helps Indian startups and brands **discover, onboard, and manage influencers**.  
It includes **Admin**, **Client (Brand)**, and **Promoter (Influencer)** flows with a working REST API and a simple frontend.

---

## ✨ Core Features

### Admin Panel
- View all promoters and users
- Update rating, delete promoter
- (Extensible) approve/ban users, view campaigns

### Client (Brand) Panel
- Create campaigns with niche + budget
- Discover/search influencers by niche, rating, followers
- Invite influencers (extensible), track status

### Promoter (Influencer) Panel
- Manage profile: niches, followers, social links
- View campaign invites (extensible)
- Track endorsements and ratings

---

## 🧰 Tech Stack

- **Backend:** Node.js, Express, Mongoose (MongoDB Atlas)
- **Database:** MongoDB (Atlas)
- **Frontend (MVP):** HTML + CSS + JavaScript (fetch API)
- **Auth (optional):** JWT-ready structure
- **Tools:** Postman/Thunder Client for API testing

---

## 🗂 Project Structure

promonet-backend/
├── controllers/
│ ├── adminController.js
│ └── promoterController.js
├── models/
│ ├── Promoter.js
│ └── User.js # (optional for auth)
├── routes/
│ ├── adminRoutes.js
│ └── promoterRoutes.js
├── data/
│ └── influencers.json # sample data (10 influencers)
├── seed.js # seed script to load sample data
├── server.js
├── .env
└── package.json

promonet-frontend/
├── index.html # Influencer directory + add form
├── style.css
└── app.js


> You can rename folders to `backend/` and `frontend/` if you prefer—just update paths accordingly.

---

## 🚀 Getting Started (Backend)

### 1) Clone & install
```bash
git clone https://github.com/VivekMane57/brandpromotion.git
cd brandpromotion/promonet-backend
npm install
