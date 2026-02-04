import { faker } from "@faker-js/faker";
import mysql from "mysql2/promise";

const skillsPool = ["Leadership", "SQL", "React", "AI", "Sustainability", "Python", "Teamwork", "Communication"];

async function run() {
  const db = await mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Haafil2004", 
    database: "hr_ai_system"
  });

  for (let i = 0; i < 40; i++) {
    const name = faker.person.fullName();
    const experience = faker.number.int({ min: 1, max: 15 });
    const skills = faker.helpers.arrayElements(skillsPool, 3);

    await db.execute(
      "INSERT INTO candidates (name, experience, skills) VALUES (?, ?, ?)",
      [name, experience, JSON.stringify(skills)]
    );
  }

  console.log("40 candidates created!");
  await db.end();
}

run();
