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
    <div>
      Users
      <form onSubmit={handleSubmit}>
        <input 
        type="text"
        value={formData.name}
        placeholder="Enter Name"
        className="border"
        onChange={(e) => setFormData({...formData, name: e.target.value})}
        />
        <input 
        type="email"
        placeholder="Enter Email"
        className="border ml-3"
        value={formData.email}
        onChange={(e) => setFormData({...formData, email: e.target.value})}
        /> 

      </form>

      <button className="bg-blue-800 rounded mt-2 p-2" >Add User</button>
    </div>
  );
};

export default Users;
