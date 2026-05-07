import React, { useState, createContext, useContext } from "react";

// Create Context
const UserContext = createContext();

// GrandChild Component
function GrandChild() {
  // Consume Context Data
  const user = useContext(UserContext);

  return (
    <div>
      <h3>GrandChild Component</h3>
      <p>User Name: {user}</p>
    </div>
  );
}

// Child Component
function Child() {
  return (
    <div>
      <h2>Child Component</h2>
      <GrandChild />
    </div>
  );
}

// Parent Component
function Parent() {
  const userName = "Ansh Kumar";

  return (
    // Provide Data
    <UserContext.Provider value={userName}>
      <div style={{ marginTop: "50px" }}>
        <h1>Context API Example</h1>
        <Child />
      </div>
    </UserContext.Provider>
  );
}

function App() {
  // Counter State
  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      {/* Counter Application */}
      <h1>Counter Application</h1>

      <h2>Count: {count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>

      <button
        onClick={() => setCount(count - 1)}
        style={{ marginLeft: "10px" }}
      >
        Decrement
      </button>

      <button
        onClick={() => setCount(0)}
        style={{ marginLeft: "10px" }}
      >
        Reset
      </button>

      {/* Context API Component */}
      <Parent />
    </div>
  );
}

export default App;