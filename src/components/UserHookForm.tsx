import React from "react";
import { useForm } from "react-hook-form";
import type { UserType } from "../types/UserType";

interface UsersProps {
  onAddUser: (user: UserType) => void;
}

const UserHookForm = ({ onAddUser }: UsersProps) => {
  const { register, handleSubmit, reset } = useForm<UserType>();

  const onSubmit = (data: UserType) => {
    const newUser: UserType = {
      id: Date.now(),
      ...data,
    };
    onAddUser(newUser);
    reset();
  };

  return (
    <div className="font-serif p-6 rounded border mb-3">
      <form onSubmit={handleSubmit(onSubmit)}>
        <h1 className="font-bold">Add Users</h1>
        <div>
          <p>Name</p>
          <input
            type="text"
            placeholder="Enter Name"
            className="border"
            {...register("name", { required: true })}
          />
          <p>Email</p>
          <input
            type="email"
            placeholder="Enter Email"
            className="border ml-3"
            {...register("email", { required: true })}
          />
        </div>
        <button
          type="submit"
          className="bg-blue-500 border-blue-900 rounded mt-3 p-1 ml-28"
        >
          Add User
        </button>
      </form>
    </div>
  );
};

export default UserHookForm;
