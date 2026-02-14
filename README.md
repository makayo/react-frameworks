# React Frameworks: Building React Applications with Different Frameworks

This repository contains four small projects exploring different React-based frameworks and runtimes:

- **Expo (React Native)**
- **Gatsby**
- **Next.js**
- **Remix**

Each project was created using the official CLI tool for that framework.

---

## 📁 Repository Structure

```
REACT-FRAMEWORKS/
│ README.md
│
├── my-expo-app/     # Created with npx create-expo-app
├── my-gatsby-app/   # Created with npx gatsby new
├── my-nextjs-app/   # Created with npx create-next-app
└── my-remix-app/    # Created with npx create-remix
```

---

## 🚀 How to Run Each Project

---

### 📱 Expo (React Native)

**What we learned**

Expo lets you build mobile apps using React.  
It handles bundling, native modules, and development tools automatically.

**How to start**

```bash
cd my-expo-app
npm install
npm start
```

Then scan the QR code with the Expo Go app on your phone.

---

### 🌐 Gatsby

**What we learned**

Gatsby is a static site generator.  
It uses GraphQL to pull data from files, APIs, or CMSs.

Great for blogs, marketing sites, and content-heavy projects.

**How to start**

```bash
cd my-gatsby-app
npm install
npm run develop
```

Open in browser:

```
http://localhost:8000
```

---

### ⚡ Next.js

**What we learned**

Next.js is a full-stack React framework.

Supports:

- Server Components
- API routes
- File-based routing
- Static and dynamic rendering

Ideal for production-grade web apps.

**How to start**

```bash
cd my-nextjs-app
npm install
npm run dev
```

Open in browser:

```
http://localhost:3000
```

---

### 🛣️ React Router / Remix

This folder was originally named `my-remix-app`, but it is actually React Router v7 Framework Mode, not Remix.

**What we learned**

React Router now supports file-based routing.  
Dynamic routes use the `$param` naming convention.

Perfect for SPAs and simple content sites.  
No loaders or server runtime required.

**How to start**

```bash
cd my-remix-app
npm install
npm run dev
```

Open in browser:

```
http://localhost:5173
```

---

## 📁 React Router Project Structure

```
routes/
  home.tsx          → /
  blog.tsx          → /blog
  blog.$slug.tsx    → /blog/:slug
root.tsx            → root layout
app.css             → global styles
```

---

## 👤 Author

Created by Mark_App Dev BAS  
**“Building React Applications with Different Frameworks”**
