# Docker on Windows Guide

## Problem
When running `docker compose up -d` on Windows, you may encounter:
```
no matching manifest for windows(10.0.26100)/amd64 in the manifest list entries
```

This happens because Docker Desktop is running in Windows container mode, but the images (postgres:15-alpine, node:18-alpine, nginx:alpine) are Linux containers.

## Solutions

### Solution 1: Switch Docker Desktop to Linux Containers (Recommended)
1. **Find Docker Desktop icon** in your system tray (bottom-right corner of Windows)
2. **Right-click** the Docker icon
3. Select **"Switch to Linux containers..."**
4. Wait for Docker to restart (may take 1-2 minutes)
5. Run `docker compose up -d` again

### Solution 2: Use WSL2 (Windows Subsystem for Linux)
1. Install WSL2 if not already installed:
   ```powershell
   wsl --install
   ```
2. Install Docker Desktop with WSL2 backend enabled
3. Open WSL2 terminal and navigate to your project
4. Run `docker compose up -d` from within WSL2

### Solution 3: Enable Experimental Features
1. Open Docker Desktop settings
2. Go to **Docker Engine**
3. Add to the JSON configuration:
   ```json
   {
     "experimental": true,
     "features": {
       "buildkit": true
     }
   }
   ```
4. Apply & Restart Docker

## Verifying Docker Mode
To check which mode Docker is in:
```powershell
docker version
```
Look for `OS/Arch: linux/amd64` in the Server section.

## Cross-Platform docker-compose.yml
The docker-compose.yml file is already cross-platform compatible. The `platform: linux/amd64` specifications ensure it will work on:
- Windows with Docker Desktop (Linux containers mode)
- Linux
- macOS (Intel and Apple Silicon)

## Troubleshooting
If you still have issues after switching to Linux containers:
1. Restart Docker Desktop completely
2. Run `docker system prune -a` to clean up
3. Ensure virtualization is enabled in BIOS
4. Check that Hyper-V is enabled in Windows Features

## Running Without Docker Desktop
Alternative: Use Podman or Rancher Desktop which have better cross-platform support out of the box.