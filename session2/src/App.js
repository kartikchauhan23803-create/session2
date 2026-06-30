import "./App.css";
import UserGreeting from "./components/UserGreeting";
import GreetingClass from "./components/GreetingClass";
import MiniProfile from "./components/MiniProfile";

function App() {
  return (
    <div className="container">

      {/* Question 1 */}
      <h1>Welcome to React JSX!</h1>

      <hr />

      {/* Question 2 */}
      <h1>Functional Component</h1>
      <UserGreeting username="Kartik Chauhan" />

      <hr />

      {/* Question 3 */}
      <h1>Class Component</h1>
      <GreetingClass username="Kartik Chauhan" />

      <hr />

      {/* Question 4 & 5 */}
      <h1>Mini Profile</h1>
      <MiniProfile />

    </div>
  );
}

export default App;