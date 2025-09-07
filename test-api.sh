#!/bin/bash

echo "Testing Birthday Sita 25 API Routes..."
echo "======================================"

# Test 1: Get all missions
echo "1. Testing GET /api/missions:"
curl -s http://localhost:3000/api/missions | jq '.' || echo "Failed to fetch missions"
echo ""

# Test 2: Get specific mission
echo "2. Testing GET /api/missions/angel:"
curl -s http://localhost:3000/api/missions/angel | jq '.' || echo "Failed to fetch Angel's mission"
echo ""

# Test 3: Test quiz results endpoint
echo "3. Testing GET /api/quiz-results:"
curl -s http://localhost:3000/api/quiz-results | jq '.' || echo "Failed to fetch quiz results"
echo ""

echo "API tests completed!"
