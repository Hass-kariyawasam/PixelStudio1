# PixelStudio Website Architecture Plan

## Project Overview
Business Name: PixelStudio  
Tagline: Creative Designs for Your Brand  

A complete responsive business website for a design services business with the following features:
- Fully responsive and mobile-friendly design
- Multiple pages: Home, About Us, Services, Pricing, Portfolio, Contact Us, Admin Dashboard
- Firebase backend (Hosting, Authentication, Firestore, Storage)
- Admin dashboard for managing orders, portfolio, and services
- Customer order tracking and invoicing

## Folder Structure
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
│   └── dashboard.html (Admin Dashboard)
├── css/
│   ├── tailwind.css (Tailwind CSS output)
│   └── styles.css (Custom styles)
├── js/
│   ├── firebase-config.js (Firebase configuration)
│   ├── app.js (Main application logic)
│   ├── admin.js (Admin dashboard logic)
│   └── components/
│       ├── header.js
│       ├── footer.js
│       └── navigation.js
├── assets/
│   ├── images/ (Static images)
│   └── icons/ (Social media icons)
├── uploads/ (Customer file uploads - temporary)
└── portfolio-images/ (Portfolio items)
```

## Website Architecture

### Pages and Components
1. **Home Page (index.html)**
   - Hero section with tagline
   - Services preview
   - Portfolio preview
   - Testimonials
   - Call-to-action

2. **About Us (about.html)**
   - Company story
   - Team members (if applicable)
   - Mission and values

3. **Services (services.html)**
   - Detailed service descriptions
   - Links to order forms for each service
   - Service packages overview

4. **Pricing (pricing.html)**
   - Package tiers for each service
   - Feature comparison tables
   - Call-to-action for ordering

5. **Portfolio (portfolio.html)**
   - Image/video gallery
   - Filtering by service type
   - Lightbox for detailed viewing

6. **Contact Us (contact.html)**
   - Contact form (name, email, message)
   - Business contact information
   - Map integration (optional)

7. **Order Form (order.html)**
   - Service selection
   - Package selection
   - File upload capability
   - Customer information collection

8. **Admin Dashboard (admin/dashboard.html)**
   - Authentication required
   - Order management
   - Portfolio management
   - Service/pricing management

### Shared Components
- Header with navigation
- Footer with social media links
- Dark mode toggle
- Live chat widget

## Database Schema (Firestore)

### Collections:
1. **services**
   ```javascript
   {
     id: string,
     name: string,
     description: string,
     icon: string, // icon identifier
     packages: [
       {
         id: string,
         name: string,
         description: string,
         features: array,
         price: number,
         deliveryTime: string
       }
     ]
   }
   ```

2. **portfolio**
   ```javascript
   {
     id: string,
     title: string,
     description: string,
     imageUrl: string, // Firebase Storage URL
     serviceType: string,
     date: timestamp
   }
   ```

3. **orders**
   ```javascript
   {
     id: string,
     customerId: string, // Firebase Auth UID or generated
     customerName: string,
     customerEmail: string,
     serviceId: string,
     packageId: string,
     files: array, // Firebase Storage URLs
     message: string,
     status: string, // 'pending', 'approved', 'completed'
     createdAt: timestamp,
     updatedAt: timestamp
   }
   ```

4. **testimonials**
   ```javascript
   {
     id: string,
     customerName: string,
     rating: number,
     comment: string,
     date: timestamp
   }
   ```

5. **invoices**
   ```javascript
   {
     id: string,
     orderId: string,
     invoiceNumber: string,
     amount: number,
     items: array,
     generatedAt: timestamp,
     pdfUrl: string // Firebase Storage URL
   }
   ```

## Firebase Integration Plan

### Authentication
- Email/password authentication for admin
- Anonymous authentication for customers (if needed)

### Firestore
- Real-time listeners for order status updates
- Batched writes for performance
- Security rules to protect data

### Storage
- Portfolio images in `portfolio/` path
- Customer uploads in `uploads/{orderId}/` path
- Proper file naming conventions

### Hosting
- Custom domain configuration
- SSL certificate
- Performance optimizations

### Security Rules
```
// Firestore rules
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

// Storage rules
service firebase.storage {
  match /b/{bucket}/o {
    match /portfolio/{allPaths=**} {
      allow read: if true;
      allow write: if isAdmin();
    }
    
    match /uploads/{orderId}/{allPaths=**} {
      allow read: if isAdmin() || isOrderOwner();
      allow write: if true;
    }
    
    function isAdmin() {
      return request.auth.token.admin == true;
    }
    
    function isOrderOwner() {
      // Extract orderId from path and compare with order document
      return true; // Simplified for now
    }
  }
}
```

## Admin Dashboard Features

### Order Management
- View all orders in a table
- Filter by status
- Update order status (Pending → Approved → Completed)
- View order details and customer information
- Download customer uploaded files

### Portfolio Management
- Upload new portfolio items (images/videos)
- Edit existing portfolio items
- Delete portfolio items
- Organize by service type

### Service Management
- Add/edit/delete services
- Manage package tiers for each service
- Update pricing and features

### Analytics (Optional)
- Order statistics
- Revenue tracking
- Popular services

## UI/UX Approach

### Design Principles
- Modern, clean, and professional look
- Consistent color scheme with brand colors
- Ample white space for readability
- Clear typography hierarchy
- Intuitive navigation

### Tailwind CSS Implementation
- Use Tailwind CSS for styling
- Custom color palette in tailwind.config.js
- Responsive utility classes
- Dark mode support using Tailwind's dark mode feature

### Components
- Reusable header and footer components
- Service cards for the services page
- Portfolio gallery with filtering
- Pricing cards with tier highlighting
- Contact form with validation
- Admin dashboard components (tables, forms, modals)

### Animations
- Subtle entrance animations for content
- Hover effects on interactive elements
- Loading states for async operations
- Smooth transitions between states

## Responsive Design Strategy

### Breakpoints
- Mobile: 0-768px
- Tablet: 769px-1024px
- Desktop: 1025px+

### Mobile-First Approach
- Start with mobile styles
- Progressively enhance for larger screens
- Touch-friendly navigation
- Optimized form layouts for mobile

### Flexible Layouts
- CSS Grid for complex layouts
- Flexbox for component alignment
- Responsive images with srcset
- Media queries for breakpoints

## Implementation Roadmap

### Phase 1: Foundation
1. Set up project structure
2. Configure Firebase project
3. Implement basic HTML structure for all pages
4. Set up Tailwind CSS
5. Create shared components (header, footer)

### Phase 2: Frontend Pages
1. Home page with hero section
2. About Us page
3. Services page with package information
4. Pricing page with tiered packages
5. Portfolio page with gallery
6. Contact Us page with form
7. Order form implementation

### Phase 3: Backend Integration
1. Firebase configuration and initialization
2. Firestore integration for services and portfolio
3. Authentication for admin dashboard
4. Storage integration for file uploads
5. Real-time order status updates

### Phase 4: Admin Dashboard
1. Admin login system
2. Order management interface
3. Portfolio management features
4. Service and pricing management
5. Dashboard analytics (optional)

### Phase 5: Advanced Features
1. Customer order tracking
2. Testimonials section
3. Live chat integration (Tawk.to/Crisp)
4. Auto-generated invoice PDFs
5. Dark mode toggle
6. SEO optimization

### Phase 6: Testing and Deployment
1. Cross-browser testing
2. Mobile responsiveness testing
3. Performance optimization
4. Security audit
5. Deployment to Firebase Hosting
6. Domain configuration

## Technical Requirements
- HTML5 for semantic markup
- Tailwind CSS for styling
- JavaScript for interactivity
- Firebase SDK for backend services
- PDF generation library (jsPDF or similar)
- Lightbox library for portfolio gallery
- Form validation

## Additional Considerations
- Accessibility compliance (WCAG 2.1)
- SEO-friendly HTML structure
- Performance optimization (lazy loading, image optimization)
- Error handling and user feedback
- Loading states for async operations
- Security best practices