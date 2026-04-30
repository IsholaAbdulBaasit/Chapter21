# Leveling Up: Abdul Baasit’s 2026 Chapter

This is a React + Vite application built with Tailwind CSS and Firebase.

## 🚀 Running the App Locally (VS Code)

To fix the errors you saw in your console and get the site working on your PC, please follow these steps exactly:

### 1. Stop "Live Server" (Port 5500)
The error **"Failed to load module script"** happens because you are using the "Live Server" extension (Port 5500). 
- **Why?** Live Server is for simple HTML/CSS/JS files. This project uses **React and TypeScript (.tsx)**, which browsers cannot read directly. 

### 2. Use the Vite Development Server
1. Open your terminal in VS Code (`Ctrl + ` ` or Terminal > New Terminal).
2. Type and run:
   ```bash
   npm install
   ```
3. Once that finishes, type and run:
   ```bash
   npm run dev
   ```
4. Click the link provided (e.g., `http://localhost:3000`). The site will now work perfectly.

## 🛑 About the MetaMask Error
The error **"Failed to connect to MetaMask"** and **"SES Removing unpermitted intrinsics"** in your screenshot are **NOT caused by this website**.
- They are caused by your **MetaMask browser extension** trying to find a crypto wallet on the page.
- Since this is a birthday celebration site and not a crypto site, these errors are **harmless** and can be ignored. They will appear on many websites you visit if you have the extension installed.

## 📁 Key Folder Structure
- `src/`: Contains all the code for the design (App, Components, etc.)
- `firebase.rules`: The security rules for the guestbook.
- `package.json`: contains the list of "dependencies" needed to run the app.
