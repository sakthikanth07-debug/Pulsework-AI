import dotenv from "dotenv";
dotenv.config({ quiet: true });

process.env.JWT_SECRET ||= "test-jwt-secret";

import { describe, test, expect, beforeAll, beforeEach, afterAll } from "@jest/globals";
import request from "supertest";
import app from "../app.js";
import { connectTestDB, clearTestDB, closeTestDB } from "./setup.js";

beforeAll(async () => {
  await connectTestDB();
}, 20000);

beforeEach(async () => {
  await clearTestDB();
});

afterAll(async () => {
  await closeTestDB();
});

const adminCredentials = {
  name: "Admin User",
  email: "admin@example.com",
  department: "CSE",
  age: 24,
  password: "password123",
};

async function registerAndLoginAdmin() {
  const agent = request.agent(app);

  const registerRes = await agent
    .post("/api/students/register")
    .send(adminCredentials);
  expect(registerRes.statusCode).toBe(201);
  expect(registerRes.body.student.password).toBeUndefined();

  const loginRes = await agent
    .post("/api/students/login")
    .send({
      email: adminCredentials.email,
      password: adminCredentials.password,
    });
  expect(loginRes.statusCode).toBe(200);
  expect(loginRes.body.success).toBe(true);

  return agent;
}

describe("Health & Public Routes", () => {
  test("GET /health returns 200", async () => {
    const response = await request(app).get("/health");
    expect(response.statusCode).toBe(200);
    expect(response.body.success).toBe(true);
  });

  test("GET /api/student returns 200", async () => {
    const response = await request(app).get("/api/student");
    expect(response.statusCode).toBe(200);
    expect(response.body.message).toBe("Student API");
  });
});

describe("Auth & Protection", () => {
  test("Unauthenticated protected routes return 401", async () => {
    const profileRes = await request(app).get("/api/students/profile");
    expect(profileRes.statusCode).toBe(401);

    const listRes = await request(app).get("/api/students");
    expect(listRes.statusCode).toBe(401);

    const createRes = await request(app)
      .post("/api/students")
      .send({ name: "Test", email: "t@example.com", department: "CSE", age: 20 });
    expect(createRes.statusCode).toBe(401);
  });

  test("Register rejects duplicate email with 409", async () => {
    const first = await request(app).post("/api/students/register").send(adminCredentials);
    expect(first.statusCode).toBe(201);

    const duplicate = await request(app).post("/api/students/register").send(adminCredentials);
    expect(duplicate.statusCode).toBe(409);
  });

  test("Login returns 404 for unknown user and 401 for wrong password", async () => {
    await request(app).post("/api/students/register").send(adminCredentials);

    const notFoundRes = await request(app)
      .post("/api/students/login")
      .send({ email: "nobody@example.com", password: "password123" });
    expect(notFoundRes.statusCode).toBe(404);

    const wrongPassRes = await request(app)
      .post("/api/students/login")
      .send({ email: adminCredentials.email, password: "wrongpassword" });
    expect(wrongPassRes.statusCode).toBe(401);
  });

  test("Profile works while logged in and returns 401 after logout", async () => {
    const agent = await registerAndLoginAdmin();

    const profileRes = await agent.get("/api/students/profile");
    expect(profileRes.statusCode).toBe(200);
    expect(profileRes.body.student.email).toBe(adminCredentials.email);

    const logoutRes = await agent.post("/api/students/logout");
    expect(logoutRes.statusCode).toBe(200);
    expect(logoutRes.body.success).toBe(true);

    const afterLogoutRes = await agent.get("/api/students/profile");
    expect(afterLogoutRes.statusCode).toBe(401);
  });
});

describe("Authenticated Student CRUD", () => {
  test("Create, read, update, and delete student", async () => {
    const agent = await registerAndLoginAdmin();

    // Create without password (matching Students.jsx form payload)
    const createRes = await agent.post("/api/students").send({
      name: "Sakthi",
      email: "sakthi@gmail.com",
      department: "CSBS",
      age: "20",
    });
    expect(createRes.statusCode).toBe(201);
    expect(createRes.body.message).toBe("Student created successfully");
    expect(createRes.body.student.password).toBeUndefined();

    const studentId = createRes.body.student._id;

    // Read all
    const listRes = await agent.get("/api/students");
    expect(listRes.statusCode).toBe(200);
    expect(listRes.body.length).toBe(2);
    expect(listRes.body[0].password).toBeUndefined();

    // Read by ID
    const getOneRes = await agent.get(`/api/students/${studentId}`);
    expect(getOneRes.statusCode).toBe(200);
    expect(getOneRes.body.email).toBe("sakthi@gmail.com");

    // Update
    const updateRes = await agent.put(`/api/students/${studentId}`).send({
      name: "Pratho",
      email: "pratho123@gmail.com",
      department: "ECE",
      age: 22,
    });
    expect(updateRes.statusCode).toBe(200);
    expect(updateRes.body.name).toBe("Pratho");
    expect(updateRes.body.email).toBe("pratho123@gmail.com");
    expect(updateRes.body.age).toBe(22);

    // Delete
    const deleteRes = await agent.delete(`/api/students/${studentId}`);
    expect(deleteRes.statusCode).toBe(200);
    expect(deleteRes.body.message).toBe("Student deleted successfully");

    // Confirm deleted
    const deletedGetRes = await agent.get(`/api/students/${studentId}`);
    expect(deletedGetRes.statusCode).toBe(404);
  });
});
