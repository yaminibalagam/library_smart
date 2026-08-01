# Smart Library — Circulation & Catalog Management System

A static, browser-based library management system that tracks a book catalog,
member registrations, and book checkouts/returns — built with plain HTML,
CSS, and JavaScript, with all data persisted in the browser via
`localStorage`.

---

## 📌 What this project is

Smart Library is a 3-page web app that simulates how a small/medium library
would manage its day-to-day operations:

| Page | Purpose |
|---|---|
| `index.html` | **Circulation dashboard** — see who currently has which book, due dates, overdue alerts, and a live checkout/return ledger |
| `catalog.html` | **Book catalog** — browse, search, filter, and sort a 300-book collection; add new books; borrow a book for a member |
| `members.html` | **Member directory** — register new members, search/filter the member list |

The three pages are connected: registering a member on `members.html` makes
them available to borrow a book on `catalog.html`, and every checkout shows
up live on `index.html`, where it can be marked returned.

---

## 🎯 Why I built this

I wanted a project that:
1. Modeled a **real-world, relatable domain** (a library) with genuine
   entities and relationships (books, members, checkouts) rather than a toy
   to-do list.
2. Demonstrated **core web fundamentals** — DOM manipulation, event
   handling, data filtering/sorting, client-side persistence — without
   relying on a framework, so the underlying mechanics are fully visible.
3. Included **multilingual data** (English, Telugu, Hindi, Tamil, Kannada,
   Marathi, Bengali, Sanskrit) to reflect a realistic Indian library
   collection, not just an English-only demo.
4. Could be **run and understood by anyone** with just a browser and VS
   Code's Live Server — no build tools, no npm install, no backend to
   configure.

---

## 🛠️ Tech Stack

### Frontend
- **HTML5** — semantic page structure
- **CSS3** — custom design system using CSS variables, Flexbox, and CSS
  Grid (no framework like Bootstrap/Tailwind)
- **Vanilla JavaScript (ES6+)** — all interactivity: DOM rendering, event
  listeners, array methods (`.filter`, `.sort`, `.map`, `.reduce`) for
  search/filter/sort logic — **no framework** (no React/Vue/Angular)

### "Backend" / Data layer
There is **no server-side backend** in this project. Instead:
- **Base catalog data** — 300 books are hardcoded as a JavaScript array of
  objects, generated originally from a **Python script** (`data_generator.py`)
  that writes the same data out to a CSV file (`books_catalog.csv`) using
  Python's built-in `csv` module.
- **User-generated data** (books added via the form, registered members,
  checkout/return records) is persisted using the **browser's `localStorage`
  API** — a key-value store built into every browser, scoped to that one
  browser/device. This acts as a lightweight, zero-setup substitute for a
  real database.

### External libraries
- **[Chart.js](https://www.chartjs.org/)** (via CDN) — bar and doughnut
  charts for genre/language/monthly breakdowns
- **Google Fonts** (Fraunces, Inter, Special Elite, IBM Plex Mono) — via CDN

### Tooling
- **VS Code** with the **Live Server** extension for local development —
  no build step, no bundler, no package manager required

---

## 📂 Project structure

```
smart-library-dashboard/
├── index.html            # Circulation dashboard (live + demo ledger)
├── script.js
├── styles.css
├── catalog.html           # Book catalog (search/filter/sort/add/borrow)
├── catalog-script.js
├── catalog-styles.css
├── members.html            # Member directory (register/search/filter)
├── members-script.js
├── data_generator.py       # Python script that generated the 300-book dataset
└── README.md
```

---

## 📊 Data model

**Book**
```js
{ id, title, author, genre, language, year, copies, cost }
```

**Member**
```js
{ id, name, email, phone, type, joinDate }
```

**Checkout** (links a Book and a Member)
```js
{ id, bookId, bookTitle, memberId, memberName,
  borrowedDate, dueDate, returnedDate, status }
```
"Available copies" and "Overdue" status are **computed on the fly** from
these records rather than stored directly — e.g. a book's availability is
`book.copies − (checkouts for that book still marked "Borrowed")`.

---

## 📖 Where the data came from

The 300-book catalog was **manually compiled from general knowledge**, not
pulled from a live bookstore/library API. Breakdown of confidence:
- **Titles and authors** across English, Telugu, Hindi, Tamil, Kannada,
  Marathi, Bengali, and Sanskrit are real, well-known, correctly-attributed
  books (classics and standard textbooks).
- **Prices, publish years used for editions, and copy counts** are
  reasonable estimates/synthetic values, not verified real-world figures.
- **Member and checkout data** is entirely synthetic sample data for
  demonstration purposes.

This project was developed with the assistance of an AI coding assistant
(Claude, by Anthropic) for drafting code, generating the sample dataset, and
debugging — the architecture, data model, and feature decisions were
directed and reviewed by me throughout.

---

## 🚀 How to run it

1. Download all files into a single folder.
2. Open that folder in VS Code.
3. Install the **Live Server** extension.
4. Right-click `index.html` → **Open with Live Server**.
5. Navigate between the Circulation Dashboard, Book Catalog, and Members
   pages using the links in each page's header.

No `npm install`, no build step — it just runs.

---

## ⚠️ Known limitations

- **Not multi-user / not centrally shared** — since data lives in
  `localStorage`, additions made in one browser aren't visible from a
  different browser or computer. A production version would need a real
  backend (e.g. Node.js/Express + a database like PostgreSQL or MongoDB)
  and an API layer.
- **No authentication** — anyone with access to the page can add/remove
  books or members.
- **No real payment/fine system** — overdue detection exists, but there's
  no fine calculation yet.

---

## 🔮 Possible next steps

- Add a Node.js/Express backend with a real database for true multi-device
  persistence
- Add authentication (librarian vs member roles)
- Add fine calculation for overdue books
- Add book reservations/waitlists
- Add CSV export/import for bulk operations
