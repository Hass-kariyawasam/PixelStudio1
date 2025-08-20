# PixelStudio Website

A complete responsive business website for a design services business built with HTML, Tailwind CSS, and JavaScript, with Firebase backend integration.

## Features

- Fully responsive and mobile-friendly design
- Multiple pages: Home, About Us, Services, Pricing, Portfolio, Contact Us, Order Form
- Admin dashboard with authentication
- Firebase integration (Auth, Firestore, Storage, Hosting)
- Dark mode toggle
- Customer order tracking
- Auto-generated invoices

## Prerequisites

- Node.js installed
- Firebase account
- Firebase CLI installed (`npm install -g firebase-tools`)

## Setup

1. Clone this repository
2. Run `npm install` to install dependencies
3. Create a Firebase project at https://console.firebase.google.com/
4. Update the Firebase configuration in `js/firebase-config.js` with your project's config
5. Enable Firebase Authentication, Firestore, and Storage in your Firebase project

## Firebase Configuration

Replace the placeholder values in `js/firebase-config.js` with your actual Firebase project configuration:

```javascript
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.appspot.com",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
};
```

## Deployment

1. Login to Firebase CLI: `firebase login`
2. Initialize Firebase project: `firebase init`
3. Deploy to Firebase Hosting: `firebase deploy`

## Project Structure

```
pixelstudio/
├── index.html (Home)
├── about.html (About Us)
├── services.html (Services)
├── pricing.html (Pricing)
├── portfolio.html (Portfolio)
├── contact.html (Contact Us)
├── order.html (Order Form)
├── admin/
│   ├── login.html (Admin Login)
│   └── handling.html (Admin Handling)
├── css/
│   └── styles.css (Custom styles)
├── js/
│   ├── firebase-config.js (Firebase configuration)
│   ├── app.js (Main application logic)
│   └── admin.js (Admin dashboard logic)
├── assets/
│   ├── images/ (Static images)
│   └── icons/ (Social media icons)
└── firebase.json (Firebase configuration)
```

## Admin Dashboard

To access the admin dashboard:
1. Navigate to `/admin/login.html`
2. Sign in with an account that has admin privileges
3. Manage orders, portfolio items, and services from the dashboard

## Database Structure

The website uses Firestore with the following collections:

- `services`: Service offerings with packages
- `portfolio`: Portfolio items with images
- `orders`: Customer orders with status tracking
- `testimonials`: Customer testimonials
- `invoices`: Generated invoices for confirmed orders

## Security Rules

For production, update the Firestore security rules to properly secure your data:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Public read access to services and portfolio
    match /services/{document} {
      allow read: if true;
      allow write: if isAdmin();
    }
    
    match /portfolio/{document} {
      allow read: if true;
      allow write: if isAdmin();
    }
    
    // Public write access to testimonials and orders
    match /testimonials/{document} {
      allow read: if true;
      allow create: if true;
      allow update: if false;
      allow delete: if isAdmin();
    }
    
    match /orders/{document} {
      allow read: if isAdmin() || isOrderOwner();
      allow create: if true;
      allow update: if isAdmin();
      allow delete: if isAdmin();
    }
    
    // Admin only access to invoices
    match /invoices/{document} {
      allow read: if isAdmin();
      allow write: if isAdmin();
    }
    
    function isAdmin() {
      return request.auth.token.admin == true;
    }
    
    function isOrderOwner() {
      return request.auth.uid == resource.data.customerId;
    }
  }
}
```

## Customization

To customize the website for your business:

1. Update the business name and tagline in all HTML files
2. Replace placeholder images with your actual images
3. Update service descriptions and pricing
4. Add your actual portfolio items
5. Customize the color scheme in `css/styles.css`
6. Update contact information in the footer

## License

This project is open source and available under the [MIT License](LICENSE).