#!/bin/bash
# Stop public tunnel for Kalp Design Studio website

if [ -f /tmp/kalp-tunnel.pid ]; then
    PID=$(cat /tmp/kalp-tunnel.pid)
    if ps -p $PID > /dev/null 2>&1; then
        kill $PID
        echo "✅ Tunnel stopped (PID: $PID)"
    else
        echo "⚠️  Tunnel was not running"
    fi
    rm /tmp/kalp-tunnel.pid
else
    echo "⚠️  No tunnel PID file found"
fi

# Also kill any localtunnel processes
pkill -f "localtunnel" 2>/dev/null
echo "✅ All tunnels cleared"

