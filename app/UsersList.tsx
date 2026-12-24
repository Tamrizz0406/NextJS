"use client";

import { useState } from "react";
import { addUser, editUser, deleteUser } from "./actions";

type User = { id: number; name: string; age: number; status: boolean };

const UsersList = ({ data }: { data: User[] }) => {
  const [modalAdd, setModalAdd] = useState(false);
  const [addName, setAddName] = useState("");
  const [addAge, setAddAge] = useState("");
  const [addStatus, setAddStatus] = useState(false);

  const [modalEdit, setModalEdit] = useState(false);
  const [editId, setEditId] = useState(0);
  const [editName, setEditName] = useState("");
  const [editAge, setEditAge] = useState("");
  const [editStatus, setEditStatus] = useState(false);

  async function addData() {
    await addUser(addName, Number(addAge), addStatus);
    setAddName("");
    setAddAge("");
    setAddStatus(false);
    setModalAdd(false);
  }

  async function editData() {
    await editUser(editId, editName, Number(editAge), editStatus);
    setModalEdit(false);
  }

  return (
    <div className="p-10">
      <button
        onClick={() => setModalAdd(true)}
        className="mb-6 rounded bg-amber-500 px-4 py-2 text-white"
      >
        Add
      </button>

      <div className="grid grid-cols-4 gap-10">
        {data.map((el) => (
          <div key={el.id} className="border border-amber-500 p-3">
            <h1>{el.name}</h1>
            <h1>{el.age}</h1>
            <h1>{el.status ? "Active" : "Inactive"}</h1>

            <div className="mt-3 flex gap-3">
              <button
                onClick={() => {
                  setEditId(el.id);
                  setEditName(el.name);
                  setEditAge(String(el.age));
                  setEditStatus(el.status);
                  setModalEdit(true);
                }}
                className="text-blue-600"
              >
                Edit
              </button>
              <button onClick={() => deleteUser(el.id)} className="text-red-600">
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {modalAdd && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50">
          <div className="flex w-80 flex-col gap-3 rounded bg-white p-5 text-black">
            <input
              value={addName}
              onChange={(e) => setAddName(e.target.value)}
              placeholder="Name"
              className="rounded border p-2"
            />
            <input
              type="number"
              value={addAge}
              onChange={(e) => setAddAge(e.target.value)}
              placeholder="Age"
              className="rounded border p-2"
            />
            <label className="flex gap-2">
              <input
                type="checkbox"
                checked={addStatus}
                onChange={(e) => setAddStatus(e.target.checked)}
              />
              Active
            </label>
            <button onClick={addData} className="rounded bg-amber-500 p-2 text-white">
              Save
            </button>
            <button onClick={() => setModalAdd(false)}>Cancel</button>
          </div>
        </div>
      )}

      {modalEdit && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50">
          <div className="flex w-80 flex-col gap-3 rounded bg-white p-5 text-black">
            <input
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              placeholder="Name"
              className="rounded border p-2"
            />
            <input
              type="number"
              value={editAge}
              onChange={(e) => setEditAge(e.target.value)}
              placeholder="Age"
              className="rounded border p-2"
            />
            <label className="flex gap-2">
              <input
                type="checkbox"
                checked={editStatus}
                onChange={(e) => setEditStatus(e.target.checked)}
              />
              Active
            </label>
            <button onClick={editData} className="rounded bg-amber-500 p-2 text-white">
              Update
            </button>
            <button onClick={() => setModalEdit(false)}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UsersList;