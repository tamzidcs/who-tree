import React from "react";
import EmployeeListView from "./EmployeeListView";

export default function HomePage(): React.ReactElement {
  return React.createElement(
    "div",
    { style: styles.container },
    React.createElement(EmployeeListView)
  );
}

const styles = {
  container: {
    display: "inline-block",
  },
};