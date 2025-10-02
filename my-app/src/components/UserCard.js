import React from "react";

const UserCard = ({ name, class1, rollnum }) => {
  return (
    <div>
      <h1>{name}</h1>
      <p>{class1}</p>
      <p>{rollnum}</p>
    </div>
  );
};

export default UserCard;
