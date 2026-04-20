# TWOEM FIBRE NETWORK

Expert Fibre Internet Installation services. High-performance, reliable connectivity for home and business.

## Modern UI/UX
The website features a compact, professional, and data-dense design built with:
- **Frontend:** React, Vite, TypeScript, Tailwind CSS, Framer Motion.
- **Backend:** Node.js, Express, MongoDB, Mongoose.
- **Admin Dashboard:** Secure JWT-protected portal for managing plans, gallery, news, and support tickets.
- **Features:** Rich Text News editor, Cloudinary image hosting, Brevo SMTP email notifications.

## Environment Variables

### Backend (`backend/.env`)
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_key
CLOUDINARY_API_SECRET=your_cloudinary_secret
BREVO_SMTP_HOST=smtp-relay.brevo.com
BREVO_SMTP_PORT=587
BREVO_SMTP_USER=your_brevo_verified_email
BREVO_SMTP_PASS=your_brevo_smtp_key
ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=bcrypt_hashed_password
```

### Frontend (`frontend/.env`)
```env
VITE_API_URL=http://localhost:5000
```

## Getting Started

### Backend
1. `cd backend`
2. `npm install`
3. `npm run dev`

### Frontend
1. `cd frontend`
2. `npm install`
3. `npm run dev`
