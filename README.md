<h1 align="center"> Premium Web Photobooth Studio</h1>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-13.5.7-black" alt="Next.js Version" />
  <img src="https://img.shields.io/badge/Tailwind%20CSS-3.0.0-blue" alt="Tailwind CSS Version" />
  <img src="https://img.shields.io/badge/Redux%20Toolkit-2.11.2-purple" alt="Redux Toolkit" />
  <img src="https://img.shields.io/badge/Framer%20Motion-11.13.1-pink" alt="Framer Motion" />
</p>

<p align="center">
  <img src="https://skillicons.dev/icons?i=nextjs,tailwind,typescript,redux,framer" alt="Tech Stack Icons" />
</p>

---

## 🌟 Overview

**Premium Web Photobooth Studio** is a high-performance, enterprise-grade web application built with **Next.js 13.5**. It offers a complete digital studio experience, from high-fidelity camera capture and advanced photo editing to a comprehensive CMS administration panel.

The project follows a strict **Modular Architecture (Hook + UI + Index)**, ensuring maximum scalability, testability, and clean separation of concerns.

---

## 🚀 Key Features

### 📷 Studio Experience

- **High-Fidelity Capture**: Real-time webcam integration with countdown timers, flash effects, and grid support.
- **20+ Designer Layouts**: A wide variety of templates ranging from "Wedding Elegance" to "Neo Tokyo" and "Spotify Viral".
- **Advanced Pro Editor**: Instagram-style editing suite including:
  - **Presets/Filters**: 10+ professional color-grade presets.
  - **Adjustments**: Precise control over Brightness, Contrast, Saturation, Sharpness, Vignette, and more.
- **Live Preview**: Real-time canvas rendering of selected layouts and effects.

### 💼 Management (CMS)

- **Interactive Dashboard**: Real-time analytics and system status.
- **Content Control**: Manage active filters, frames, and promotional carousels.
- **User Management**: Comprehensive administration of system users and permissions.

### 🎨 Visual & UX

- **Luxury Aesthetics**: Built with **Aceternity UI** and **Tailwind CSS** for a premium, dark-mode focused design.
- **Micro-interactions**: Smooth transitions and animations powered by **Framer Motion**.
- **Responsive Design**: Optimized for both large studio displays and mobile devices.

---

## 🏗️ Technical Architecture

The project implements a modern **"Separation of Concerns"** pattern:

- **`index.tsx`**: The entry point / Bridge component.
- **`*-hook.ts`**: Dedicated business logic, state management, and side effects.
- **`*-ui.tsx`**: Pure presentational components.
- **Redux Toolkit**: Centralized global state management for cross-component data synchronization.

---

## 🛠️ Tech Stack

- **Core**: Next.js 13.5 (App Router), TypeScript 5.0
- **State**: Redux Toolkit (RTK)
- **Styling**: Tailwind CSS, Shadcn UI, Aceternity UI
- **Animation**: Framer Motion
- **Icons**: Lucide React
- **Validation**: Zod + React Hook Form

---

## ⚙️ Setup & Installation

### Prerequisites

- Node.js 18.x or later
- npm or yarn

### Installation Steps

1. **Clone the repository**

   ```bash
   git clone https://github.com/Mochrks/web-camera-photo
   cd web-camera-photo
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Run the development server**

   ```bash
   npm run dev
   ```

4. **Open the application**
   Navigate to [http://localhost:3000](http://localhost:3000)

---

## 📁 Project Structure

```text
src/
├── app/              # Next.js App Router & Layouts
├── components/       # UI Library
│   ├── camera/       # Camera system & Layouts
│   ├── demo/         # Shared demo components
│   ├── pages/        # Page-specific modular components
│   └── ui/           # Generic base components (Shadcn)
├── hooks/            # Global custom hooks
├── store/            # Redux Toolkit state management
├── types/            # Centralized TypeScript definitions
└── utils/            # Shared utility functions (Canvas, cn, etc.)
```

## Connect with me:

[![GitHub](https://img.shields.io/badge/GitHub-333?style=for-the-badge&logo=github&logoColor=white)](https://github.com/mochrks)
[![YouTube](https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://youtube.com/@Gdvisuel)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://instagram.com/mochrks)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/mochrks)
[![Behance](https://img.shields.io/badge/Behance-1769FF?style=for-the-badge&logo=behance&logoColor=white)](https://behance.net/mochrks)
[![Dribbble](https://img.shields.io/badge/Dribbble-EA4C89?style=for-the-badge&logo=dribbble&logoColor=white)](https://dribbble.com/mochrks)
