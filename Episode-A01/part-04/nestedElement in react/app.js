const parent = React.createElement(
  "div",
  { id: "parent" },
  React.createElement("div", { id: "child" }, [ 
    React.createElement("h1", { id: "heading" }, "H1 tag"),
    React.createElement("p", { id: "content" }, "P tag"),
  ])
);

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(parent);
