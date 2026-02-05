#!/bin/bash
# Create public tunnel for Kalp Design Studio website

cd /Users/dipesh/Documents/kalp

echo "🌐 Creating public tunnel for your website..."
echo ""

# Check if server is running
if ! lsof -ti:8080 > /dev/null 2>&1; then
    echo "⚠️  Server is not running on port 8080"
    echo "Starting server first..."
    ./start-server.sh
    sleep 2
fi

echo "Creating public tunnel..."
echo "This will create a public URL that anyone can access..."
echo ""

# Use localtunnel to create public URL
npx --yes localtunnel --port 8080 2>&1 | tee /tmp/kalp-tunnel.log &
TUNNEL_PID=$!
echo $TUNNEL_PID > /tmp/kalp-tunnel.pid

sleep 5

# Extract the URL from the output
TUNNEL_URL=$(grep -o 'https://[a-z0-9-]*\.loca\.lt' /tmp/kalp-tunnel.log 2>/dev/null | head -1)

if [ -n "$TUNNEL_URL" ]; then
    echo ""
    echo "✅ Public tunnel created successfully!"
    echo ""
    echo "🌍 Public URL (accessible from anywhere):"
    echo "   $TUNNEL_URL"
    echo ""
    echo "📱 Share this link with anyone to access your website!"
    echo ""
    echo "📝 Tunnel PID: $TUNNEL_PID"
    echo "📋 Logs: /tmp/kalp-tunnel.log"
    echo ""
    echo "To stop the tunnel, run:"
    echo "  kill $TUNNEL_PID"
    echo "  or"
    echo "  ./stop-tunnel.sh"
else
    echo ""
    echo "⚠️  Tunnel is starting... Check the output above for the URL"
    echo "Or check logs: cat /tmp/kalp-tunnel.log"
fi

