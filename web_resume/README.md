# Imran Latif Portfolio

This is a React single-page portfolio built with Create React App and hosted as static files. The production site is configured for the domain root at `https://imran.latif.ca`.

## Local development

From this `web_resume` directory:

```bash
npm install
npm start
```

The development site opens at `http://localhost:3000`.

## Prepare a HostPapa cPanel upload

### One-time API setup

1. In cPanel, open **Security → Manage API Tokens** and create a token. Copy the token value when cPanel displays it; the token list later shows the token name, not its secret value.
2. In the local `web_resume/.env` file, add `ImranPortfolioUploader=YOUR_TOKEN_VALUE`. Keep the value private. `.env` is ignored by Git, and the deploy script reads this key locally.

### Publish an update

After committing and pushing your changes to `main`, run this from the `web_resume` directory:

```bash
npm run deploy
```

This command builds the optimized site into `build/`, adds the current Git commit count and short hash to the generated `manifest.json`, creates `cpanel-upload.zip` as a manual fallback, then uploads the files in `build/` to the `imran.latif.ca` document root through cPanel's HTTPS API. The ZIP and upload contain the stamped manifest.

The uploader uses the existing remote folders in the document root and overwrites matching files. It does not delete old files, change DNS, or configure SSL. Keep the token out of React variables such as `REACT_APP_*` and out of Git.

### Upload with cPanel File Manager

1. Sign in to HostPapa and open **My cPanel**.
2. Open **File Manager** and go to the document root for `imran.latif.ca`. For a primary domain this is commonly `public_html`; use the domain's configured document root if it differs.
3. Upload `cpanel-upload.zip` there.
4. Select the ZIP and choose **Extract**. Extract it into the document root itself. After extraction, `index.html` should be directly in that folder, not one level down in a `build` folder.
5. Open the site over `https://imran.latif.ca` and confirm it loads.

HostPapa's File Manager upload instructions require folders to be compressed before upload. For FTP, you can instead upload the *contents* of `build/` directly into the same document root. Do not upload `node_modules/` or the source files.

HostPapa guides: [Upload files to cPanel](https://www.hostpapa.com/knowledgebase/how-to-upload-files-to-cpanel-for-your-website/) and [Upload files with FTP](https://www.hostpapa.com/knowledgebase/upload-files-ftp/).

## HTTPS certificate

The React build produces static website files; it does not issue or install an SSL certificate. Configure the domain's certificate and HTTPS settings in HostPapa/cPanel. Once the domain points to this hosting account and the certificate is active, serve the uploaded site at `https://imran.latif.ca`.

This app uses `HashRouter`, so its client-side routes work on static Apache hosting without additional rewrite rules.
