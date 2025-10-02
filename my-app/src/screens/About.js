import React from "react";
import Title from "../components/Title";
import UnorderedList from "../components/UnorderedList";
import Contact from "./Contact";

function About() {
  return (
    <>
      <Title name="Title-React page" />
      <UnorderedList name="unordered list" />
      <Contact name="this our contact" />
    </>
  );
}
export default About;
