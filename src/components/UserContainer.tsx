import React, { useEffect, useState } from "react";
import ListUser from "./ListUser";
import type { UserType } from "../types/UserType";
import Users from "./Users";

const UserContainer = () => {
  const [users, setUsers] = useState<UserType[]>([])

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
    <div className="gap-2 ">
        <ListUser users={users}/>
        <Users onAddUser={AddUser}/>
    </div>
  );
};

export default UserContainer;
