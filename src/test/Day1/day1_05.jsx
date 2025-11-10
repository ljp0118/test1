import React from "react";

const list = [
  { id: 1001, name: "ljp1" },
  { id: 1002, name: "ljp2" },
  { id: 1003, name: "ljp3" },
];
function List1() {
  return (
    <div>
      this is div
      <ul>
        {list.map(item => {
          return <li key={item.id}>{item.name}</li>;
        })}
      </ul>
    </div>
  );
}
export default List1;
