#!/bin/bash

# Test treasure progress API functionality
echo "🧪 Testing Treasure Progress API..."

BASE_URL="http://localhost:3000"

echo ""
echo "1. Testing GET /api/treasure-progress (fetch current progress)..."
curl -s -X GET "$BASE_URL/api/treasure-progress" | jq '.'

echo ""
echo "2. Testing POST /api/treasure-progress (simulate successful guess)..."
curl -s -X POST "$BASE_URL/api/treasure-progress" \
  -H "Content-Type: application/json" \
  -d '{
    "friendSlug": "angel",
    "method": "direct",
    "points": 3,
    "isCorrect": true
  }' | jq '.'

echo ""
echo "3. Testing GET /api/treasure-progress again (check if progress was saved)..."
curl -s -X GET "$BASE_URL/api/treasure-progress" | jq '.'

echo ""
echo "4. Testing POST /api/treasure-progress (simulate incorrect guess)..."
curl -s -X POST "$BASE_URL/api/treasure-progress" \
  -H "Content-Type: application/json" \
  -d '{
    "friendSlug": "felis",
    "method": "hint",
    "points": 0,
    "isCorrect": false
  }' | jq '.'

echo ""
echo "5. Final GET /api/treasure-progress (check final state)..."
curl -s -X GET "$BASE_URL/api/treasure-progress" | jq '.'

echo ""
echo "✅ Test complete!"
