# 🛒 BazarDor (বাজার দর)

### A Bengali-language platform for exploring everyday market prices in Bangladesh.

**BazarDor** is a Bengali-language web application designed to make everyday market price information accessible to people across Bangladesh.

Users can explore essential commodities, browse products by category, view detailed product information, and stay informed about market prices through an intuitive and user-friendly interface.

The application fetches product and market price data from the **Programming Hero BazarDor API** and presents the information in a clean, organized format tailored for Bangladeshi users.

Developed independently as an academic project, BazarDor demonstrates modern frontend development practices, API integration, authentication, and responsive user interface design.

<p align="center">
  <a href="https://bazardor-nu-gray.vercel.app/">
    <img src="https://img.shields.io/badge/Live%20Demo-Visit%20BazarDor-008C45?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Demo" />
  </a>
  <a href="https://github.com/suvonath/Bazar-Dor">
    <img src="https://img.shields.io/badge/GitHub-Source%20Code-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Repository" />
  </a>
</p>

---

## 🌐 Live Demo

**Live Website:** [https://bazardor-nu-gray.vercel.app/](https://bazardor-nu-gray.vercel.app/)

**GitHub Repository:** [https://github.com/suvonath/Bazar-Dor](https://github.com/suvonath/Bazar-Dor)

---

## 📸 Application Preview

<p align="center">
  <img src="docs/screenshots/homepage.png" alt="BazarDor Homepage" width="100%" />
</p>

<p align="center">
  <em>BazarDor — Homepage showcasing product categories and everyday market prices.</em>
</p>

---

## ✨ Key Features

- **🇧🇩 Bengali User Interface:** A fully Bengali interface (`lang="bn"`) with Hind Siliguri typography, designed specifically for Bangladeshi users.
- **📊 Market Price Information:** Fetches product and market price information dynamically from an external API.
- **📂 Category-Based Browsing:** Explore essential commodities through organized product categories.
- **🛍️ Product Information:** Access individual product details and pricing.
- **🔐 Secure Authentication:** Register and sign in using email and password.
- **🌐 Social Authentication:** Supports Google and GitHub login through Better Auth.
- **👤 Personal Profile:** Access and update personal profile information.
- **📈 Dynamic Price Marquee:** Displays scrolling market price information.
- **🔔 Toast Notifications:** Provides interactive feedback for user actions.
- **⏳ Loading States:** Includes loading indicators for a smoother navigation experience.
- **⚡ Optimized Data Fetching:** Utilizes Next.js Server Components and server-side data fetching with revalidation.

---

## 🛠️ Technology Stack

### Frontend

| Technology | Purpose |
|---|---|
| [Next.js 16](https://nextjs.org/) | React framework and App Router |
| [React 19](https://react.dev/) | Component-based UI development |
| [TypeScript 5](https://www.typescriptlang.org/) | Static typing |
| [Tailwind CSS 4](https://tailwindcss.com/) | Utility-first styling |
| [daisyUI 5](https://daisyui.com/) | UI component library |
| [Hind Siliguri](https://fonts.google.com/specimen/Hind+Siliguri) | Bengali typography |

### Backend & Authentication

| Technology | Purpose |
|---|---|
| [MongoDB](https://www.mongodb.com/) | Database |
| [Better Auth](https://www.better-auth.com/) | Authentication |
| [MongoDB Adapter](https://www.better-auth.com/docs/adapters/mongo) | Better Auth database integration |
| Google OAuth | Social authentication |
| GitHub OAuth | Social authentication |

### Libraries & Utilities

| Package | Purpose |
|---|---|
| [react-hot-toast](https://react-hot-toast.com/) | Toast notifications |
| [react-marquee-text](https://www.npmjs.com/package/react-marquee-text) | Scrolling price ticker |
| React Compiler | React performance optimization |

### External API

| API | Purpose |
|---|---|
| Programming Hero BazarDor API | Product categories and market price information |

---

## 🔌 API Integration

BazarDor uses the **Programming Hero BazarDor API** to retrieve category and product information.

### API Base URL

```text
https://openapi.programming-hero.com/api/bazardor
```

### Available Endpoints

| Endpoint | Method | Description |
|---|---|---|
| `/categories` | GET | Retrieve all product categories |
| `/categories/chal` | GET | Retrieve a single category by slug |
| `/products` | GET | Retrieve all products |
| `/products?category=chal` | GET | Retrieve products filtered by category |
| `/products/1` | GET | Retrieve a single product by ID |

### Example API Requests

**1. Get All Categories**

```http
GET https://openapi.programming-hero.com/api/bazardor/categories
```

**2. Get a Single Category**

```http
GET https://openapi.programming-hero.com/api/bazardor/categories/chal
```

**3. Get All Products**

```http
GET https://openapi.programming-hero.com/api/bazardor/products
```

**4. Filter Products by Category**

```http
GET https://openapi.programming-hero.com/api/bazardor/products?category=chal
```

**5. Get a Single Product**

```http
GET https://openapi.programming-hero.com/api/bazardor/products/1
```

---

## 📁 Project Structure

```text
Bazar-Dor/
│
├── src/
│   │
│   ├── app/
│   │   ├── sign-up/
│   │   │   └── page.tsx
│   │   │
│   │   ├── favicon.ico
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── loading.tsx
│   │   ├── not-found.tsx
│   │   └── page.tsx
│   │
│   ├── components/
│   │   ├── AuthForm.tsx
│   │   ├── Avatar.tsx
│   │   ├── CategoryProductGrid.tsx
│   │   ├── ChangeBadge.tsx
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   ├── HomeHero.tsx
│   │   ├── MarqueeSection.tsx
│   │   ├── NavLink.tsx
│   │   ├── NavLinks.tsx
│   │   ├── PriceCard.tsx
│   │   ├── PriceSection.tsx
│   │   ├── SignOutButton.tsx
│   │   ├── Skeleton.tsx
│   │   ├── SubmitButton.tsx
│   │   ├── Toaster.tsx
│   │   ├── ToastHandler.tsx
│   │   ├── UserInfo.tsx
│   │   └── UserMenu.tsx
│   │
│   ├── lib/
│   │   ├── auth-client.ts
│   │   ├── auth.ts
│   │   ├── messages.ts
│   │   └── products.ts
│   │
│   └── proxy.ts
│
├── .env
├── .gitignore
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── package-lock.json
├── README.md
└── tsconfig.json
```

---

## 🚀 Getting Started

Follow these steps to run BazarDor locally.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/) (LTS recommended)
- npm
- [Git](https://git-scm.com/)
- [MongoDB Atlas](https://www.mongodb.com/atlas) account or a MongoDB instance

### 1. Clone the Repository

```bash
git clone https://github.com/suvonath/Bazar-Dor.git
```

### 2. Navigate to the Project Directory

```bash
cd Bazar-Dor
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env.local` file in the root directory:

```env
# MongoDB Configuration
MONGODB_URL=your-mongodb-connection-string

# Better Auth Configuration
BETTER_AUTH_URL=http://localhost:3000

# Google OAuth (Optional)
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=

# GitHub OAuth (Optional)
GITHUB_CLIENT_ID=
GITHUB_CLIENT_SECRET=
```

**Important:**

- Replace the MongoDB placeholder with your actual connection string.
- Configure Google and GitHub OAuth credentials to enable social authentication.
- Set the appropriate production URL when deploying.
- Never commit `.env.local` or expose sensitive credentials in your repository.

### 5. Start the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates an optimized production build |
| `npm run start` | Starts the production server |
| `npm run lint` | Runs ESLint |

---

## 🔐 Authentication

BazarDor uses **Better Auth** with MongoDB integration for user authentication.

Supported authentication methods:

- Email and password
- Google OAuth
- GitHub OAuth

Authenticated users can access their protected profile area and manage their personal information.

---

## 🔒 Security

- Better Auth manages authentication workflows.
- MongoDB provides persistent database storage.
- Environment variables are used for sensitive configuration.
- Protected routes restrict access to authenticated areas.
- OAuth credentials are configured separately from application source code.

---

## ☁️ Deployment

BazarDor is deployed on [Vercel](https://vercel.com/).

**Production URL:** [https://bazardor-nu-gray.vercel.app/](https://bazardor-nu-gray.vercel.app/)

To deploy your own instance:

1. Fork or clone the repository.
2. Import the repository into Vercel.
3. Configure the required environment variables.
4. Update Google and GitHub OAuth callback URLs.
5. Deploy the application.

---

## 👨‍💻 Developer

**Suvo Dev Nath**

Full-Stack Developer

- **GitHub:** [@suvonath](https://github.com/suvonath)
- **Repository:** [Bazar-Dor](https://github.com/suvonath/Bazar-Dor)
- **Live Application:** [BazarDor](https://bazardor-nu-gray.vercel.app/)

---

## 📄 License

This project was developed for academic and educational purposes.

No open-source license has currently been assigned to this repository. All rights are reserved by the author unless otherwise stated.

---

<p align="center">
  Made with ❤️ by <a href="https://github.com/suvonath">Suvo Dev Nath</a>
  <br />
  <strong>BazarDor (বাজার দর) — Making everyday market prices easier to explore.</strong>
</p>