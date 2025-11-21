import React, { useState } from "react";
import type { UserType } from "../types/UserType";

interface UsersProps {
  onAddUser: (user: UserType) => void;
}

const Users = ({ onAddUser }: UsersProps) => {
  
  const [formData, setFormData] = useState<
    Required<Pick<UserType, "name" | "email">>
  >({ name: "", email: "" });
  const handleSubmit = (event) => {
    event.preventDefault();
    const newUser: UserType = {
      id: Date.now(),
      email: formData.email,
      name: formData.name,
    };
    onAddUser(newUser);
    setFormData({ name: "", email: "" });
  };

  return (
    <div className="font-serif p-6 rounded border mb-3 ">
      <form onSubmit={handleSubmit}>
        <h1 className="font-bold">Add Users</h1>
        <div>
        <p>Name</p>
        <input
          type="text"
          value={formData.name}
          placeholder="Enter Name"
          className="border"
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
        <p>Email</p>
        <input
          type="email"
          placeholder="Enter Email"
          className="border ml-3"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />
        </div>
      </form>
      <button
        className="bg-blue-500 border-blue-900 rounded mt-3 p-1 ml-28 "
        onClick={handleSubmit}
      >
        Add User
      </button>
    </div>
  );
};

export default Users;
