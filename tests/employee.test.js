
const request = require("supertest");
const app = require("../src/app");

describe("Employee API", () => {

    test("GET /employees should return all employees", async () => {
        const response = await request(app)
            .get("/employees");

        expect(response.statusCode).toBe(200);
        expect(response.body.length).toBeGreaterThan(0);
    });

    test("GET /employees/1 should return employee", async () => {
        const response = await request(app)
            .get("/employees/1");

        expect(response.statusCode).toBe(200);
        expect(response.body.name).toBe("Kiran");
    });

    test("GET /employees/99 should return 404", async () => {
        const response = await request(app)
            .get("/employees/99");

        expect(response.statusCode).toBe(404);
    });

    test("POST /employees should add employee", async () => {
        const response = await request(app)
            .post("/employees")
            .send({
                name: "Arjun",
                department: "Finance",
                email: "arjun@example.com"
            });

        expect(response.statusCode).toBe(201);
        expect(response.body.name).toBe("Arjun");
    });

    test("POST /employees should reject missing fields", async () => {
        const response = await request(app)
            .post("/employees")
            .send({
                name: "Arjun"
            });

        expect(response.statusCode).toBe(400);
    });

});
