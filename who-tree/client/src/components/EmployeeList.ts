import React from "react";
import Table from "./Table";

export interface Employee {
  id: number;
  first_name: string;
  last_name: string;
  department: string;
  title: string;
  location: string;
}

export interface EmployeeListProps {
  data: Employee[];
}

export default function EmployeeList({
  data,
}: EmployeeListProps): React.ReactElement {
  return React.createElement(
    "div",
    { style: styles.container },
    React.createElement(Table, { rows: data })
  );
}

const styles = {
  container: {
    display: "flex",
    flexDirection: "row",
    width: "70vw",
    backgroundColor: "",
  },
};