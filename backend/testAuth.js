const axios = require("axios");

const BASE_URL = "http://localhost:5000/api/auth";

async function testAuthentication() {
    try {
        // REGISTER STUDENT
        console.log("\nTesting Student Registration...");

        const registerResponse = await axios.post(
            `${BASE_URL}/register`,
            {
                name: "Swetha",
                email: "swetha@gmail.com",
                password: "swetha123"
            }
        );

        console.log("Registration:", registerResponse.data.message);

    } catch (error) {
        console.log(
            "Registration:",
            error.response?.data?.message || error.message
        );
    }

    try {
        // LOGIN STUDENT
        console.log("\nTesting Student Login...");

        const loginResponse = await axios.post(
            `${BASE_URL}/login`,
            {
                email: "swetha@gmail.com",
                password: "swetha123"
            }
        );

        console.log("Login:", loginResponse.data.message);
        console.log("JWT Token:", loginResponse.data.token);
        console.log("Student:", loginResponse.data.user);

    } catch (error) {
        console.log(
            "Login:",
            error.response?.data?.message || error.message
        );
    }
}

testAuthentication();