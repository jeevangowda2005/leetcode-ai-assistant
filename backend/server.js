import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

/* Middleware */
app.use(cors());
app.use(express.json());

/* Test route */
app.get("/", (req, res) => {
  res.send("Backend is working");
});

/* AI analyze route */
app.post("/analyze", async (req, res) => {

  const { problem } = req.body;

  console.log("Problem received:", problem);

  const fakeAI = {
    analysis: `
Problem Summary:
Check if the array contains duplicate values.

Approach:
Use a HashSet to track elements while iterating through the array.
If an element already exists in the set, a duplicate is found.

Time Complexity: O(n)

Space Complexity: O(n)
`,

    code: `
import java.util.*;

class Solution {
    public boolean containsDuplicate(int[] nums) {

        HashSet<Integer> set = new HashSet<>();

        for(int n : nums){

            if(set.contains(n)){
                return true;
            }

            set.add(n);
        }

        return false;
    }
}
`
  };

  res.json(fakeAI);

});

/* Start server */
const PORT = 5001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});