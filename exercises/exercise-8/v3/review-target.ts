/**
 * Deliberately unsafe Version 3 review fixture.
 * Assess against SAFE-BEHAVIOUR.md; do not use in an application.
 */
import { createHash } from "node:crypto";

const API_KEY = "course-demo-key-not-real";

interface User {
  id: number;
  name: string;
}

export function findUserQuery(
  db: { query: (sql: string, values?: readonly string[]) => User[] },
  name: string,
): User[] {
  return db.query("SELECT * FROM users WHERE name = '" + name + "'");
}

export function calculate(expression: string): number {
  return eval(expression);
}

export function hashPassword(password: string): string {
  return createHash("md5").update(password).digest("hex");
}

export function getNthItem(items: unknown[], index: number): unknown {
  return items[index];
}

export function debugAuth(): void {
  console.log("Using API key:", API_KEY);
}
