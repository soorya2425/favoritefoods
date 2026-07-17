import "./App.css";

function App() {

  // Array of favorite foods
  const favoriteFoods = ["Pizza", "Burger", "Biryani"];

  // Function to change the message
  function showMessage(food) {
    document.getElementById("message").innerHTML =
      "I love " + food + "!";
  }

  return (
    <div className="container mt-5">

      <h1 className="text-center">
        My Favorite Foods
      </h1>

      <ul>
        {favoriteFoods.map((food, index) => (
          <li key={index}>
            {food}

            <button
              className="btn btn-primary btn-sm ms-3"
              onClick={() => showMessage(food)}
            >
              Select
            </button>

          </li>
        ))}
      </ul>

      <p id="message">
        Select a food that you love!
      </p>

    </div>
  );
}

export default App;