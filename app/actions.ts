"use server";

import { revalidatePath } from "next/cache";

const api = "https://to-dos-api.softclub.tj/api/users";

async function send(url: string, method: string, body?: object) {
  try {
    const res = await fetch(url, {
      method,
      headers: body ? { "Content-Type": "application/json" } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });

    console.log(method, url, res.status, await res.text());
    revalidatePath("/");
  } catch (error) {
    console.log(method, url, "ПРИЧИНА:", (error as Error).cause);
  }
}

export async function addUser(name: string, age: number, status: boolean) {
  await send(api, "POST", { name, age, status });
}

export async function editUser(id: number, name: string, age: number, status: boolean) {
  await send(api, "PUT", { id, name, age, status });
}

export async function deleteUser(id: number) {
  await send(`${api}?id=${id}`, "DELETE");
}