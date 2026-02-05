#!/bin/bash
# Start script for Kalp Design Studio website server

cd /Users/dipesh/Documents/kalp

# Kill any existing server on port 8080
lsof -ti:8080 | xargs kill -9 2>/dev/null

# Start Python HTTP server on all interfaces (0.0.0.0)
echo "Starting server..."
python3 -m http.server 8080 --bind 0.0.0.0 > /tmp/kalp-server.log 2>&1 &
SERVER_PID=$!
echo $SERVER_PID > /tmp/kalp-server.pid

sleep 2

if ps -p $SERVER_PID > /dev/null 2>&1; then
    LOCAL_IP=$(ipconfig getifaddr en0 2>/dev/null || ipconfig getifaddr en1 2>/dev/null || ifconfig | grep "inet " | grep -v 127.0.0.1 | awk '{print $2}' | head -1)
    echo ""
    echo "✅ Server started successfully!"
    echo ""
    echo "🌐 Access from this computer:"
    echo "   http://localhost:8080"
    echo ""
    echo "📱 Access from other devices on same WiFi:"
    echo "   http://${LOCAL_IP}:8080"
    echo ""
    echo "📝 Server PID: $SERVER_PID"
    echo "📋 Logs: /tmp/kalp-server.log"
    echo ""
    echo "To stop the server, run:"
    echo "  kill $SERVER_PID"
    echo "  or"
    echo "  ./stop-server.sh"
else
    echo "❌ Failed to start server"
    cat /tmp/kalp-server.log
fi

