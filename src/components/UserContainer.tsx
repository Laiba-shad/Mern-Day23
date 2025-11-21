import React, { useEffect, useState } from "react";
import ListUser from "./ListUser";
import type { UserType } from "../types/UserType";
import UserHookForm from "./UserHookForm";

const UserContainer = () => {
  const [users, setUsers] = useState<UserType[]>([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data: UserType[]) => {
        setUsers(data);
        console.log(data);
      })
      .catch((error) => console.error(error));
  }, []);

  const AddUser = (newUser: UserType) => {
    setUsers((prev) => [...prev, newUser]);
  };

  return (
    <div className="items-center justify-items-center ">
      <hr />
      <UserHookForm onAddUser={AddUser} />

      {/* <Users onAddUser={AddUser} /> */}
      <div className="flex justify-between items-center max-w-sm w-full text-sm">
        <h1 className="">Users</h1>
        {users.length}
      </div>
      <ListUser users={users} />
    </div>
  );
};

export default UserContainer;
