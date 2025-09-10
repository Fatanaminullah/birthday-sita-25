#!/usr/bin/env node

// Simple test to check if database migration is needed
console.log("🔍 Testing treasure_guessing_progress API...\n");

async function testAPI() {
  try {
    console.log("Testing GET /api/treasure-progress...");
    const response = await fetch("http://localhost:3000/api/treasure-progress");

    if (response.ok) {
      const data = await response.json();
      console.log("✅ API Success - Response:", JSON.stringify(data, null, 2));

      if (data.error && data.error.includes("guessed_correctly")) {
        console.log("\n❌ MIGRATION NEEDED: guessed_correctly column missing");
        return false;
      } else {
        console.log("\n✅ Database schema appears to be correct");
        return true;
      }
    } else {
      const errorText = await response.text();
      console.log("❌ API Error:", response.status, errorText);

      if (errorText.includes("guessed_correctly")) {
        console.log("\n❌ MIGRATION NEEDED: guessed_correctly column missing");
        return false;
      }
    }
  } catch (error) {
    console.error("❌ Test failed:", error.message);
    return false;
  }
}

testAPI().then((success) => {
  if (!success) {
    console.log(
      "\n📝 TO FIX: Run the migration script in Supabase SQL Editor:"
    );
    console.log("   docs/db/fix_treasure_progress_table.sql");
  }
  process.exit(success ? 0 : 1);
});
