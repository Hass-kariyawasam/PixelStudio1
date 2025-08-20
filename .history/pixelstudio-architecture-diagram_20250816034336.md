# PixelStudio System Architecture

## Component Diagram

```mermaid
graph TD
    A[User Browser] --> B[Website Pages]
    A --> C[Admin Dashboard]
    
    B --> B1[Home Page]
    B --> B2[About Page]
    B --> B3[Services Page]
    B --> B4[Pricing Page]
    B --> B5[Portfolio Page]
    B --> B6[Contact Page]
    B --> B7[Order Form]
    
    C --> C1[Order Management]
    C --> C2[Portfolio Management]
    C --> C3[Service Management]
    C --> C4[Authentication]
    
    B -- Public Access --> D[Firebase]
    C -- Admin Access --> D
    
    D --> D1[Firestore Database]
    D --> D2[Firebase Auth]
    D --> D3[Firebase Storage]
    D --> D4[Firebase Hosting]
    
    D1 --> D11[Services Collection]
    D1 --> D12[Portfolio Collection]
    D1 --> D13[Orders Collection]
    D1 --> D14[Testimonials Collection]
    D1 --> D15[Invoices Collection]
    
    D3 --> D31[Portfolio Images]
    D3 --> D32[Customer Uploads]
    
    E[Live Chat Service] --> A
    F[PDF Generation] --> C
```

## Data Flow Diagram

```mermaid
graph LR
    A[Customer] --> B[Website]
    B --> C[Firebase]
    
    C --> C1[Firestore]
    C --> C2[Storage]
    C --> C3[Auth]
    
    C1 --> D[Services Data]
    C1 --> E[Portfolio Data]
    C1 --> F[Orders Data]
    
    C2 --> G[Images/Videos]
    
    H[Admin] --> I[Admin Dashboard]
    I --> C
    
    I --> J[Manage Orders]
    I --> K[Manage Portfolio]
    I --> L[Manage Services]
```

## Folder Structure Diagram

```mermaid
graph TD
    A[pixelstudio/] --> B[index.html]
    A --> C[about.html]
    A --> D[services.html]
    A --> E[pricing.html]
    A --> F[portfolio.html]
    A --> G[contact.html]
    A --> H[order.html]
    A --> I[admin/]
    A --> J[css/]
    A --> K[js/]
    A --> L[assets/]
    A --> M[uploads/]
    A --> N[portfolio-images/]
    
    I --> I1[dashboard.html]
    
    J --> J1[tailwind.css]
    J --> J2[styles.css]
    
    K --> K1[firebase-config.js]
    K --> K2[app.js]
    K --> K3[admin.js]
    K --> K4[components/]
    
    K4 --> K41[header.js]
    K4 --> K42[footer.js]
    K4 --> K43[navigation.js]
    
    L --> L1[images/]
    L --> L2[icons/]