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

### One-time API setup

1. In cPanel, open **Security → Manage API Tokens**, create a token, and copy its value when it is displayed.
2. Add the token to the ignored local file `web_resume/.env` as `ImranPortfolioUploader=YOUR_TOKEN_VALUE`. Keep it private; do not use a `REACT_APP_*` name or commit it.

### Publish an update

After committing and pushing your changes to `main`, open a terminal in `web_resume` and run:

```bash
npm run deploy
```

This runs the production build, stamps the generated manifest with the current commit count and short hash, creates `cpanel-upload.zip` as a fallback, and uploads the build files through cPanel's HTTPS API to the `imran.latif.ca` document root. You do not need to run `npm run build` separately. The deploy command overwrites matching remote files; it does not change DNS or configure SSL.

To verify an upload, open **File Manager → Home → `imran.latif.ca`**, click **Reload**, and view `manifest.json`. It should contain `commit_count` and `git_commit` values for the deployed commit. If the API upload fails, the ZIP is available at `web_resume/cpanel-upload.zip` for manual upload and extraction into that same document root.

HostPapa guides: [Upload files to cPanel](https://www.hostpapa.com/knowledgebase/how-to-upload-files-to-cpanel-for-your-website/) and [Upload files with FTP](https://www.hostpapa.com/knowledgebase/upload-files-ftp/).

The build creates static files; HostPapa manages the SSL certificate separately. Once the subdomain points to the hosting account and the certificate is active, visit `https://imran.latif.ca`.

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
