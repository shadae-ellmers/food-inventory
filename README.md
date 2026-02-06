# Food Inventory

A small, local-only web app for tracking the food I have at home — including expiry dates and where items are stored in the kitchen.

This project is designed as a personal tool to reduce food waste, avoid buying duplicates, and make it easier to see what needs to be used soon.

---

## Purpose

The goal of this app is to:
- Keep a simple inventory of food items
- Track **expiry dates** so nothing gets forgotten
- Record **where items are stored** (e.g. fridge, freezer, pantry, cupboard)

This is not intended to be a production or multi-user app — it’s a practical, personal project.

---

## Features

- Add, update, and remove food items
- Store expiry dates for each item
- Track item location within the kitchen
- Simple UI focused on usability over complexity
- Local database via Prisma

---

## Tech Stack

- **Framework:** Next.js
- **Language:** TypeScript
- **Frontend:** React
- **Styling:** Tailwind CSS
- **Database / ORM:** Prisma
- **UI Components:** react-select

---

## Running Locally

This app is intended to be run locally only.

### 1. Clone the repository

```bash
git clone https://github.com/shadae-ellmers/food-inventory.git
cd food-inventory
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up Prisma

```bash
npx prisma generate
npx prisma migrate dev
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Open http://localhost:3000 in your browser.

