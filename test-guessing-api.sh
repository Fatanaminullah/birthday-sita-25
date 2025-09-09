#!/bin/bash

echo "🎯 Testing Guess-the-Friend Functionality"
echo "========================================"

# API Endpoint
API_BASE="http://localhost:3000/api"

echo "1. Testing GET request for mystery data..."
curl -s "${API_BASE}/treasure-mysteries?friend_slug=angel" | jq '.'

echo -e "\n2. Testing POST request for guess submission..."
curl -s -X POST "${API_BASE}/treasure-mysteries" \
  -H "Content-Type: application/json" \
  -d '{
    "friendSlug": "angel",
    "guess": "Angel",
    "method": "direct"
  }' | jq '.'

echo -e "\n3. Testing incorrect guess..."
curl -s -X POST "${API_BASE}/treasure-mysteries" \
  -H "Content-Type: application/json" \
  -d '{
    "friendSlug": "felis",
    "guess": "Wrong Name",
    "method": "hint"
  }' | jq '.'

echo -e "\n✅ API tests completed!"
echo "Start the dev server with: npm run dev"
echo "Then visit: http://localhost:3000/guess-the-friend"
