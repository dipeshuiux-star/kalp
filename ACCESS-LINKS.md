# Kalp Design Studio - Website Access Links

## Current Access Methods

### 1. Local Network Access (Same WiFi)
**URL:** http://192.168.66.9:8080

This works for devices on the same WiFi network.

### 2. Public Access Options

#### Option A: Install Node.js and use localtunnel (Recommended)
```bash
# Install Node.js from https://nodejs.org/
# Then run:
npx localtunnel --port 8080
```

#### Option B: Use ngrok (Requires account)
```bash
# Install ngrok from https://ngrok.com/
# Then run:
ngrok http 8080
```

#### Option C: Use serveo.net (No installation needed)
```bash
ssh -R 80:localhost:8080 serveo.net
```

### 3. Quick Share Link
If you want to share with others on your local network, use:
**http://192.168.66.9:8080**

## Server Status
- Local URL: http://localhost:8080
- Network URL: http://192.168.66.9:8080
- Server PID: Check with: ps aux | grep "http.server"

## To Start Server
```bash
./start-server.sh
```

## To Stop Server
```bash
./stop-server.sh
```

