#!/bin/bash

echo "🔍 E-Commerce App Verification"
echo "================================"
echo ""

# Check if ports are in use
echo "✓ Checking ports..."

# Try backend
echo ""
echo "Backend (Port 5000):"
if curl -s http://localhost:5000/health > /dev/null 2>&1; then
  echo "  ✓ Running"
  echo "  API: http://localhost:5000/api"
  echo "  Health: http://localhost:5000/health"
else
  echo "  ✗ Not responding"
fi

# Try frontend on different ports
echo ""
echo "Frontend:"
for port in 3000 3001 3002 3003 3004; do
  if curl -s http://localhost:$port > /dev/null 2>&1; then
    echo "  ✓ Running on port $port"
    echo "  URL: http://localhost:$port"
    break
  fi
done

echo ""
echo "================================"
echo "If both are running, try:"
echo "  Frontend: http://localhost:3003 (or check above)"
echo "  Backend API: http://localhost:5000/api"
echo ""
