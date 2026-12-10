<div align="center">

# Imran Latif — Portfolio & Resume

**A personal portfolio website showcasing my journey as a full-stack developer.**

[![Live Site](https://img.shields.io/badge/Live-imran.latif.ca-blue?style=for-the-badge)](https://imran.latif.ca/)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![License](https://img.shields.io/badge/License-Personal-lightgrey?style=for-the-badge)](#-license)

> This is my portfolio — a passion project that fulfilled my creative needs.

</div>

---

## ✨ Features

- **Responsive single-page application** — clean layout that adapts across devices
- **Home & Hero section** — personal introduction and professional summary
- **Experience section** — timeline of professional and project experience
- **Projects & Highlights** — dedicated cards for notable work including:
  - FIRST Stronghold 2016 — Home page of VFL
  - FIRST Steamworks 2017 — Capstone Project
  - Autonomous Vehicle Path Planning — Capstone Project
  - The Beat Revival Project — User-generated time trials and more
- **Resume download** — one-click access to my current resume
- **Font Awesome icons** — integrated via Kit for crisp, scalable iconography

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend Framework | React (Create React App) |
| Styling | CSS3 |
| Icons | Font Awesome 6.7.2 (Kit) |
| Fonts | Font Awesome Free webfonts |
| Deployment | Custom domain via `imran.latif.ca` |

> This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or later recommended)
- npm or yarn

### Installation

1. **Open the React app folder**

   ```bash
   cd web_resume
   npm install
   npm start
   ```

## Deploy to HostPapa cPanel

Run this from the `web_resume` directory to create the production build and upload archive:

```bash
npm run deploy
```

The command writes the optimized site to `web_resume/build/` and creates `web_resume/cpanel-upload.zip`. The archive contains the build files at its top level, so `index.html` will be directly in the website folder after extraction.

In HostPapa, open **My cPanel** > **File Manager**, navigate to the document root configured for `imran.latif.ca` (usually `public_html` for a primary domain), upload `cpanel-upload.zip`, and extract it into that document root. Do not extract it into a nested `build` folder. For FTP, upload the contents of `build/` directly instead. Do not upload the React source folder or `node_modules/`.

HostPapa guides: [Upload files to cPanel](https://www.hostpapa.com/knowledgebase/how-to-upload-files-to-cpanel-for-your-website/) and [Upload files with FTP](https://www.hostpapa.com/knowledgebase/upload-files-ftp/).

The build only creates static files; the SSL certificate is managed separately in HostPapa/cPanel. Once the domain points to the hosting account and the certificate is active, visit the site over `https://imran.latif.ca`.

### Preview on a phone

To view the development site on a phone connected to the same Wi-Fi network:

1. Open a terminal in the `web_resume` directory and start the server so it accepts connections from other devices on your network:

   **PowerShell (Windows):**

   ```powershell
   $env:HOST = "0.0.0.0"
   npm start
   ```

   **macOS/Linux:**

   ```bash
   HOST=0.0.0.0 npm start
   ```

2. Find the computer's local IPv4 address (`ipconfig` on Windows, or `ip addr` on macOS/Linux).
3. On your phone, open `http://<computer-ip>:3000`, replacing `<computer-ip>` with that address. For example: `http://192.168.1.25:3000`.

Keep the development server running while testing. If your computer's firewall asks, allow Node.js on your private network. Both devices must be on the same network; guest Wi-Fi or network isolation can prevent the phone from reaching the computer.
