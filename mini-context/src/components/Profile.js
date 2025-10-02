import React, { useContext } from "react";
import UserContext from "../context/UserContext";

function Profile() {
  const { user } = useContext(UserContext);

  if (!user) return <h3>please login</h3>;
  return <h1> welcome to ur profile, {user.username}</h1>;
}

export default Profile;
