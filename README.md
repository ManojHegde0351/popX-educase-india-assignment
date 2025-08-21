# PopX Multi-Page App

A mobile-first React application built with **Vite**, **React Router**, and **Tailwind CSS**.  
This app replicates the **PopX design** with pages for Welcome, Register, Login, and Account.

---

##  Pages

- **Welcome Page**
  - Entry point with options to **Create Account** or **Login**
- **Register Page**
  - Collects user details with form validation
  - All fields mandatory **except Company Name**
- **Login Page**
  - User login with validation
- **Account Page**
  - Displays user profile with avatar, email, and description
  - Includes editable avatar camera icon
  - Styled with white header and gray background sections

---

##  Features

- **Multi-page Navigation** with React Router
- **Responsive UI** (375×812, mobile-first)
- **Custom Typography** (`Rubik, Medium`)
- **Floating Labels** on inputs
- **Color Palette** includes:
  - Brand Purple `#6A0DFF`
  - Hover Overlay `#E70B897B`
- **Form Validation**
  - Register: Full Name, Phone, Email, Password required, Company Name
  - Login: Email & Password required
  - Red asterisk (`*`) only appears when validation fails
- **Account Page**
  - Avatar + Camera edit icon
  - White container for header
  - Gray background for content
  - Dashed separators per design
- **Hover Effects** (subtle transparent overlay on all inputs & buttons)
- **Error Handling** with inline error messages

---

##  Tech Stack

- [React (Vite)](https://vitejs.dev/)
- [React Router DOM](https://reactrouter.com/)
- [Tailwind CSS](https://tailwindcss.com/)

---

##  how to Start the Project

1. **Clone the repository**
   git clone https://github.com/your-username/popx-multipage.git
   cd popx-multipage
Install dependencies

npm install
(Make sure you have Node.js v16+ installed)

Run the development server
npm run dev

The project will start on:
http://localhost:5173

Build for production
npm run build

Preview production buil
npm run preview
