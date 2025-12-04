#!/bin/bash

# Cloud SQL Proxy Configuration
CONNECTION_NAME="polar-office-473008-e9:asia-southeast1:postgres-db"
PORT=5432
PROXY_PID_FILE="/tmp/cloud-sql-proxy.pid"

# Check if proxy is already running
if [ -f "$PROXY_PID_FILE" ]; then
    PID=$(cat "$PROXY_PID_FILE")
    if ps -p $PID > /dev/null 2>&1; then
        echo "✓ Cloud SQL Proxy already running (PID: $PID)"
        exit 0
    else
        # PID file exists but process is not running, clean up
        rm "$PROXY_PID_FILE"
    fi
fi

# Check if port is already in use
if lsof -Pi :$PORT -sTCP:LISTEN -t >/dev/null 2>&1; then
    echo "✓ Cloud SQL Proxy already running on port $PORT"
    exit 0
fi

# Start the proxy in the background
echo "🔌 Starting Cloud SQL Proxy..."
nohup cloud-sql-proxy $CONNECTION_NAME --port $PORT > /tmp/cloud-sql-proxy.log 2>&1 &
PROXY_PID=$!

# Save PID
echo $PROXY_PID > "$PROXY_PID_FILE"

# Wait a moment to ensure it starts
sleep 2

# Verify it started
if ps -p $PROXY_PID > /dev/null 2>&1; then
    echo "✓ Cloud SQL Proxy started successfully (PID: $PROXY_PID)"
else
    echo "✗ Failed to start Cloud SQL Proxy"
    rm "$PROXY_PID_FILE"
    exit 1
fi
