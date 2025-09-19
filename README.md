
# Apartment Management System

## Overview

The **Apartment Management System** is a full-stack web application tailored to efficiently manage residential apartments. It supports operations such as tenant management, parking slot allocation, staff roles, visitor logs, and lease tracking through an interactive dashboard.

## Features

* **Tenant Management**

  * Add, update, delete tenant records
  * Assign tenants to flats
  * View lease agreements and history

* **Flat & Parking Management**

  * Manage multiple flats and parking slots
  * Assign flats and parking to tenants
  * View occupancy and availability

* **Staff Roles**

  * Distinguish between roles like admin, security, manager
  * Role-based access and interfaces

* **Visitor Logs**

  * Security staff can log visitors
  * Admins can track visitor history

* **Lease Agreements**

  * Maintain records of lease durations
  * Associate lease data with tenants and flats

* **Dashboard Interface**

  * Role-specific layouts (admin/security/etc.)
  * Dynamic CRUD interfaces for various entities

## Entity Relationship Diagram

![ER Diagram](https://github.com/Keerthi-Kumar-M/Apartment-management-_system/blob/main/ER%20Diagrams.svg)


## Technologies Used

* **Frontend:** React.js, Tailwind CSS, Lucide Icons
* **Backend:** Express.js 
* **Database:** MySQL


## Installation & Setup

1. **Clone the repository**

   ```bash
   git clone https://github.com/Keerthi-Kumar-M/Apartment-management-_system.git
   cd Apartment-management-_system
   ```

2. **Install frontend dependencies**

   ```bash
   cd client
   npm install
   ```

3. **Start the frontend**

   ```bash
   npm run dev
   ```

4. **Access the app in browser**

   ```
   http://localhost:3000
   ```

## Folder Structure

```
Apartment-management-_system/
├── client/                 # React frontend
│   ├── public/             # Static files
│   ├── src/                # Components, pages, hooks, context
│   ├── assets/             # ER Diagram and other visuals
│   └── ...
├── routes/                 # Express route handlers (if used)
├── supabase/               # Supabase schema and migrations
├── README.md               # Documentation
└── ...
```

---


