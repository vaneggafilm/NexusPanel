# NexusPanel Deployment Guide

## 🚀 Easy Install (Any Directory)

You can install NexusPanel in **any** folder (e.g., `/home/username/panel` or `/var/www/panel`). You do not need to be in `/root`.

1. **Upload Files**: Upload the project files to any folder on your server.
2. **Run Installer**: SSH into your server, go to that folder, and run:

```bash
chmod +x install.sh
sudo ./install.sh
```

**What the script does:**
*   Installs Node.js & Nginx automatically.
*   Builds the app *inside* the current folder.
*   Configures Nginx to point to this specific folder.

---

## 🔐 Default Credentials

*   **Username:** `kevinchde`
*   **Password:** `Skyfullof2025^`

---

## Manual Build (Optional)

If you cannot run the script, do this manually:

1.  **Install Node.js & Nginx**:
    ```bash
    curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
    sudo apt-get install -y nodejs nginx
    ```
2.  **Install & Build**:
    ```bash
    npm install
    echo "API_KEY=your_key" > .env
    npm run build
    ```
3.  **Point Nginx to the `dist` folder**:
    Update your nginx config root to: `/path/to/your/folder/dist`
