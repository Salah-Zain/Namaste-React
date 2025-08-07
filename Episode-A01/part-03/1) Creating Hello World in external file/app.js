const heading = React.createElement(
  "h1",
  { id: "head" },
  "Hello World from React"
);

// "h1", this is element

// props are children plus attributes that we pass it.
// { id: "head" } this is the attributes.

// "Hello World from React" this is the children go inside h1 element.
// { id: "head" },"Hello World from React"  these are the props.

console.log(heading);

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(heading);

// at the end of the day this React.createElement is just a object. React.createElement(object)
// check console.log(heading)

// root.render(heading); this render function job is to take this object(React.Element) create the h1 tag which browser understands
// and put it on he Dom.
