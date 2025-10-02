import React from "react";
import UserCard from "../components/UserCard";
import data from "../utils/data";

const UserList = () => {
  return (
    // eslint-disable-next-line no-undef
    <div>
      {data.map(({ name, class1, rollnum }, index) => {
        return (
          <UserCard key={index} name={name} class1={class1} rollnum={rollnum} />
        );
      })}
    </div>
  );
};

export default UserList;
