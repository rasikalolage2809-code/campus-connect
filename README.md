# CampusConnect - AI-Powered Campus Event Management Portal 🚀

![CampusConnect Banner](https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80)

A production-grade, full-stack SaaS platform designed for university campuses and Google Student Ambassador communities. Built to streamline event discovery, ticketing, and analytics with a modern, glassmorphic UI and Firebase backend.

## ✨ Key Features

- **Modern Google Aesthetic:** Glassmorphism, tailored color palettes, GSAP-powered scroll animations, and seamless Dark/Light mode toggling.
- **Firebase Backend:** Fully integrated with Firebase Authentication, Cloud Firestore (Real-time DB), and Cloud Storage.
- **Advanced QR Ticketing:** Dynamically generates encrypted QR codes (`QRCode.js`) for secure event check-ins.
- **Progressive Web App (PWA):** Installs natively on desktop and mobile devices with offline caching support via Service Workers.
- **Role-Based Dashboards:** 
  - **Admin:** Real-time analytics charts (`Chart.js`), drag-and-drop cloud file uploads, and live registration tracking.
  - **Student:** AI-powered event recommendations, downloadable tickets, and personalized schedules.

## 🛠️ Technology Stack

- **Frontend:** HTML5, Vanilla CSS3, Vanilla JavaScript (ES6+ Modules)
- **Backend & Cloud:** Firebase (Auth, Firestore, Storage)
- **Animations:** GSAP (GreenSock)
- **Tools:** Chart.js (Analytics), QRCode.js (Ticketing)
- **Architecture:** Progressive Web App (PWA) offline-first caching

## 🚀 Getting Started

### Prerequisites
To run this project with live cloud synchronization, you will need a Firebase account.

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/campus-connect.git
   cd campus-connect
   ```

2. **Configure Firebase:**
   Open `js/firebase-config.js` and replace the placeholder `firebaseConfig` object with your actual project credentials from the Firebase Console.

3. **Run a Local Server:**
   Since the app uses ES Modules and Service Workers, it must be run via a local server (do not just double click the HTML file).
   ```bash
   npx serve .
   # OR
   python -m http.server 8080
   ```

4. **View the App:**
   Open `http://localhost:8080` in your browser.

## 📱 PWA Support
This application is fully PWA compliant. It includes a `manifest.json` and a `service-worker.js`. Once deployed over HTTPS, users will be prompted to "Install App" to their home screens.

## 📝 License
This project is open-source and available under the [MIT License](LICENSE). Designed and built as a portfolio showcase.
