const axios = require("axios");

const BASE_URL = "http://127.0.0.1:5000";

async function testGoals() {
    try {
        // STEP 1: LOGIN
        console.log("\n1. Student Login");

        const loginResponse = await axios.post(
            `${BASE_URL}/api/auth/login`,
            {
                email: "swetha@gmail.com",
                password: "swetha123"
            }
        );

        const token = loginResponse.data.token;

        console.log("Login Successful!");

        const config = {
            headers: {
                Authorization: `Bearer ${token}`
            }
        };

        // STEP 2: ADD GOAL
        console.log("\n2. Adding New Goal");

        const addResponse = await axios.post(
            `${BASE_URL}/api/goals/add`,
            {
                title: "Learn React",
                description: "Complete React fundamentals",
                category: "Academic",
                deadline: "2026-12-20"
            },
            config
        );

        const goalId = addResponse.data.goal._id;

        console.log(addResponse.data.message);
        console.log("Goal ID:", goalId);

        // STEP 3: VIEW GOALS
        console.log("\n3. Fetching Student Goals");

        const viewResponse = await axios.get(
            `${BASE_URL}/api/goals/my-goals`,
            config
        );

        console.log("Total Goals:", viewResponse.data.length);
        console.log(viewResponse.data);

        // STEP 4: UPDATE GOAL
        console.log("\n4. Updating Goal");

        const updateResponse = await axios.put(
            `${BASE_URL}/api/goals/update/${goalId}`,
            {
                progress: 50
            },
            config
        );

        console.log(updateResponse.data.message);
        console.log("Updated Progress:", updateResponse.data.goal.progress);
        console.log("Updated Status:", updateResponse.data.goal.status);

        // STEP 5: DELETE GOAL
        console.log("\n5. Deleting Goal");

        const deleteResponse = await axios.delete(
            `${BASE_URL}/api/goals/delete/${goalId}`,
            config
        );

        console.log(deleteResponse.data.message);

        console.log("\nAll Goal API Tests Completed Successfully!");

    } catch (error) {
        console.error(
            "\nTest Failed:",
            error.response?.data || error.message
        );
    }
}

testGoals();