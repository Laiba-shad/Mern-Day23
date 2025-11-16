import type { UserType } from "../types/UserType";

interface ListUserProps {
  users: UserType[];
}

const ListUser = ({ users }: ListUserProps) => {
  return (
    <div className="flex gap-2 items-center justify-center flex-wrap border">
      <h1>User List</h1>
      {users.map((user) => (
        <div className="border gap-2 shadow-2xl">
          <span>{user.name}</span>
          <span>{user.email}</span>
          <span>{user.phone}</span>
          <span>{user.id}</span>
        </div>
      ))}
    </div>
  );
};

export default ListUser;
