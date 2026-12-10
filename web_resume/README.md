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

Run this from the `web_resume` directory whenever you want to publish an update:

```bash
npm run deploy
```

This command builds the optimized site into `build/` and creates `cpanel-upload.zip` in this directory. The ZIP contains the contents of `build/` at its top level, including `index.html`.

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
