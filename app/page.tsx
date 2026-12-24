import UsersList from "./UsersList";

const Users = async () => {
  const api = "https://to-dos-api.softclub.tj/api/users";

  const res = await fetch(api);
  const { data } = await res.json();

  return <UsersList data={data} />;
};

export default Users;