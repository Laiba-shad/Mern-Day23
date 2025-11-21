import type { UserType } from "../types/UserType";

interface ListUserProps {
  users: UserType[];
}

const ListUser = ({ users }: ListUserProps) => {
  return (
    <div className="grid grid-cols-4 gap-2 items-center justify-center max-w-3xl rounded-2xl p-5 text-xs">
      {users.map((user) => (
        <div className="gap-2 shadow-md rounded-2xl flex flex-col items-center justify-center p-4 ">
          <span className="font-bold"> {user.name}</span>
          <span>Id: {user.id}</span>

          <span> {user.email}</span>
          <span>{user.phone}</span>
        </div>
      ))}
    </div>
  );
};

export default ListUser;
