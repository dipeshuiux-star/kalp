#!/bin/bash
# Stop script for Kalp Design Studio website server

if [ -f /tmp/kalp-server.pid ]; then
    PID=$(cat /tmp/kalp-server.pid)
    if ps -p $PID > /dev/null 2>&1; then
        kill $PID
        echo "✅ Server stopped (PID: $PID)"
    else
        echo "⚠️  Server was not running"
    fi
    rm /tmp/kalp-server.pid
else
    echo "⚠️  No server PID file found"
fi

# Also kill any process on port 8080
lsof -ti:8080 | xargs kill -9 2>/dev/null
echo "✅ Port 8080 cleared"

