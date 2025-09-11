#!/usr/bin/env node

/* eslint-disable @typescript-eslint/no-require-imports */
/* eslint-disable @typescript-eslint/no-unused-vars */

// Test script to verify treasure_guessing_progress table and API functionality
const fs = require("fs");
const path = require("path");

// Load environment variables
require("dotenv").config({ path: ".env.local" });

async function testTreasureDB() {
  console.log("🔍 Testing treasure_guessing_progress functionality...\n");

  try {
    // Test API endpoints
    console.log("📡 Testing API endpoints...");

    // Test GET /api/treasure-progress
    console.log("  → GET /api/treasure-progress");
    const getResponse = await fetch(
      "http://localhost:3000/api/treasure-progress"
    );

    if (getResponse.ok) {
      const data = await getResponse.json();
      console.log("  ✅ Success:", data);
    } else {
      const error = await getResponse.text();
      console.log("  ❌ Failed:", getResponse.status, error);
    }

    // Test POST /api/treasure-progress
    console.log("\n  → POST /api/treasure-progress");
    const postResponse = await fetch(
      "http://localhost:3000/api/treasure-progress",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          friendSlug: "angel",
          method: "direct",
          points: 3,
          isCorrect: true,
        }),
      }
    );

    if (postResponse.ok) {
      const data = await postResponse.json();
      console.log("  ✅ Success:", data);
    } else {
      const error = await postResponse.text();
      console.log("  ❌ Failed:", postResponse.status, error);
    }

    // Test treasure mysteries API
    console.log("\n  → GET /api/treasure-mysteries?friend_slug=angel");
    const mysteryResponse = await fetch(
      "http://localhost:3000/api/treasure-mysteries?friend_slug=angel"
    );

    if (mysteryResponse.ok) {
      const data = await mysteryResponse.json();
      console.log("  ✅ Mystery data loaded successfully");
    } else {
      const error = await mysteryResponse.text();
      console.log("  ❌ Failed:", mysteryResponse.status, error);
    }

    console.log("\n🎉 Test completed!");
  } catch (error) {
    console.error("❌ Test failed:", error.message);
    process.exit(1);
  }
}

// Run the test
if (require.main === module) {
  testTreasureDB();
}

module.exports = { testTreasureDB };
