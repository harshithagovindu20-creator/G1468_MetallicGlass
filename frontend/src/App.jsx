/*
import { useState } from "react";
import "./App.css";

function App() {
  const [composition, setComposition] = useState({
    Zr_at_percent: "50",
    Cu_at_percent: "25",
    Ni_at_percent: "15",
    Al_at_percent: "10",
  });

  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const compositionFields = [
    ["Zr_at_percent", "Zr (at.%)"],
    ["Cu_at_percent", "Cu (at.%)"],
    ["Ni_at_percent", "Ni (at.%)"],
    ["Al_at_percent", "Al (at.%)"],
  ];

  const totalComposition = compositionFields.reduce(
    (sum, [key]) => sum + (Number(composition[key]) || 0),
    0
  );

  const handleChange = (event) => {
    const { name, value } = event.target;

    setComposition((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
    setPrediction(null);
  };

  const handlePredict = async () => {
    setLoading(true);
    setError("");
    setPrediction(null);

    try {
      const inputData = Object.fromEntries(
        Object.entries(composition).map(([key, value]) => [
          key,
          Number(value),
        ])
      );

      if (
        Object.values(composition).some(
          (value) => value.trim() === ""
        )
      ) {
        throw new Error("Please enter all four compositions.");
      }

      if (
        Object.values(inputData).some(
          (value) => !Number.isFinite(value) || value < 0
        )
      ) {
        throw new Error("Enter valid non-negative values.");
      }

      if (Math.abs(totalComposition - 100) > 0.01) {
        throw new Error(
          "Total alloy composition must equal 100 at.%."
        );
      }

      
        const response = await fetch(
  
          `${import.meta.env.VITE_API_URL}/predict`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(inputData),
        }
      );

      
      
const responseText = await response.text();

let result;

try {
  result = JSON.parse(responseText);
} catch {
  throw new Error(
    `Invalid backend response: ${responseText.slice(0, 200)}`
  );
}
      if (!response.ok) {
        throw new Error(
          typeof result.detail === "string"
            ? result.detail
            : JSON.stringify(result.detail || result)
        );
      }

      setPrediction(result);

    } catch (err) {
      setError(
        err.message || "Unable to connect to prediction API."
      );
    } finally {
      setLoading(false);
    }
  };

  // Read predictions returned by the backend.
  const getValue = (...keys) => {
    for (const key of keys) {
      if (
        prediction?.[key] !== undefined &&
        prediction?.[key] !== null
      ) {
        return prediction[key];
      }

      if (
        prediction?.predictions?.[key] !== undefined &&
        prediction?.predictions?.[key] !== null
      ) {
        return prediction.predictions[key];
      }
    }

    return null;
  };

  const resultFields = [
    {
      label: "Glass Transition Temperature",
      symbol: "Tg",
      value: getValue("predicted_Tg", "Tg", "predicted_tg"),
    },
    {
      label: "Crystallization Temperature",
      symbol: "Tx",
      value: getValue("predicted_Tx", "Tx", "predicted_tx"),
    },
    {
      label: "Liquidus Temperature",
      symbol: "Tl",
      value: getValue("predicted_Tl", "Tl", "predicted_tl"),
    },
    {
      label: "Critical Casting Diameter",
      symbol: "Dmax",
      value: getValue("predicted_Dmax", "Dmax", "predicted_dmax"),
    },
  ];

  return (
    <div className="app">

      <header className="header">
        <h1>METALLIC GLASS</h1>
        <p>Machine Learning Based Prediction System</p>
        <span className="status">
          ML Prediction Dashboard
        </span>
      </header>

      <main className="container">

        <section className="panel">
          <h2>Alloy Composition</h2>

          <p className="description">
            Enter the atomic percentage of each element.
          </p>

          {compositionFields.map(([key, label]) => (
            <div className="field" key={key}>
              <label htmlFor={key}>{label}</label>

              <input
                id={key}
                type="number"
                name={key}
                min="0"
                max="100"
                step="any"
                value={composition[key]}
                onChange={handleChange}
                placeholder="Enter value"
              />
            </div>
          ))}

          <p className="total">
            Total Composition: {totalComposition.toFixed(2)} at.%
          </p>

          <p className="description">
            Thermal properties and Dmax will be predicted
            automatically by the machine learning backend.
          </p>

          <button onClick={handlePredict} disabled={loading}>
            {loading ? "Predicting..." : "Predict Properties"}
          </button>

          {error && <p className="error">{error}</p>}
        </section>

        <section className="panel result">
          <h2>Prediction Results</h2>

          {!prediction && !loading && !error && (
            <p className="description">
              Enter alloy composition and click Predict Properties.
            </p>
          )}

          {loading && (
            <p>Processing your alloy composition...</p>
          )}

          {prediction && (
            <div className="prediction-output">
              <h3>Prediction Successful</h3>

              <div className="results-grid">
                {resultFields.map((item) => (
                  <div className="result-card" key={item.symbol}>
                    <p>{item.label}</p>
                    <h2>{item.symbol}</h2>

                    <strong>
                      {item.value !== null &&
                      Number.isFinite(Number(item.value))
                        ? Number(item.value).toFixed(4)
                        : "Not returned"}
                    </strong>
                  </div>
                ))}
              </div>

              <p className="description">
                Results returned by the machine learning backend.
              </p>
            </div>
          )}
        </section>

      </main>

      <footer>
        Metallic Glass | Machine Learning Project
      </footer>

    </div>
  );
}

export default App;*/

import { useState } from "react";
import "./App.css";

// Metallic Glass FastAPI backend URL
const API_URL = (
  import.meta.env.VITE_API_URL ||
  "https://g1468-metallic-glass-77hus7a2i-metallic-glass.vercel.app"
).replace(/\/+$/, "");

function App() {
  const [composition, setComposition] = useState({
    Zr_at_percent: "50",
    Cu_at_percent: "25",
    Ni_at_percent: "15",
    Al_at_percent: "10",
  });

  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const compositionFields = [
    ["Zr_at_percent", "Zr (at.%)"],
    ["Cu_at_percent", "Cu (at.%)"],
    ["Ni_at_percent", "Ni (at.%)"],
    ["Al_at_percent", "Al (at.%)"],
  ];

  const totalComposition = compositionFields.reduce(
    (sum, [key]) => sum + (Number(composition[key]) || 0),
    0
  );

  // Update composition input
  const handleChange = (event) => {
    const { name, value } = event.target;

    setComposition((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
    setPrediction(null);
  };

  // Send alloy composition to backend
  const handlePredict = async () => {
    setError("");
    setPrediction(null);

    // Validate empty inputs
    if (
      Object.values(composition).some(
        (value) => value.trim() === ""
      )
    ) {
      setError("Please enter all four compositions.");
      return;
    }

    // Convert input values into numbers
    const inputData = Object.fromEntries(
      Object.entries(composition).map(([key, value]) => [
        key,
        Number(value),
      ])
    );

    // Validate numerical values
    if (
      Object.values(inputData).some(
        (value) =>
          !Number.isFinite(value) ||
          value < 0 ||
          value > 100
      )
    ) {
      setError("Enter valid percentages between 0 and 100.");
      return;
    }

    // Validate total composition
    const total = Object.values(inputData).reduce(
      (sum, value) => sum + value,
      0
    );

    if (Math.abs(total - 100) > 0.01) {
      setError("Total alloy composition must equal 100 at.%.");
      return;
    }

    setLoading(true);

    try {
      // Connect to FastAPI backend
      const response = await fetch(`${API_URL}/predict`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(inputData),
      });

      // Read backend response
      const responseText = await response.text();

      let result;

      try {
        result = JSON.parse(responseText);
      } catch {
        throw new Error(
          `Backend returned an invalid response. HTTP ${response.status}: ${responseText.slice(0, 200)}`
        );
      }

      // Handle backend errors
      if (!response.ok) {
        throw new Error(
          typeof result.detail === "string"
            ? result.detail
            : JSON.stringify(result.detail || result)
        );
      }

      // Store prediction results
      setPrediction(result);

    } catch (err) {
      console.error("Prediction API Error:", err);

      setError(
        err.message === "Failed to fetch"
          ? "Unable to connect to backend. Check the backend URL, server status and CORS configuration."
          : err.message || "Prediction failed. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  // Read values from different possible backend response formats
  const getValue = (...keys) => {
    for (const key of keys) {
      if (
        prediction?.[key] !== undefined &&
        prediction?.[key] !== null
      ) {
        return prediction[key];
      }

      if (
        prediction?.predictions?.[key] !== undefined &&
        prediction?.predictions?.[key] !== null
      ) {
        return prediction.predictions[key];
      }
    }

    return null;
  };

  const resultFields = [
    {
      label: "Glass Transition Temperature",
      symbol: "Tg",
      value: getValue("predicted_Tg", "Tg", "predicted_tg"),
    },
    {
      label: "Crystallization Temperature",
      symbol: "Tx",
      value: getValue("predicted_Tx", "Tx", "predicted_tx"),
    },
    {
      label: "Liquidus Temperature",
      symbol: "Tl",
      value: getValue("predicted_Tl", "Tl", "predicted_tl"),
    },
    {
      label: "Critical Casting Diameter",
      symbol: "Dmax",
      value: getValue("predicted_Dmax", "Dmax", "predicted_dmax"),
    },
  ];

  return (
    <div className="app">

      <header className="header">
        <h1>METALLIC GLASS</h1>
        <p>Machine Learning Based Prediction System</p>

        <span className="status">
          ML Prediction Dashboard
        </span>
      </header>

      <main className="container">

        {/* Alloy Composition Panel */}
        <section className="panel">
          <h2>Alloy Composition</h2>

          <p className="description">
            Enter the atomic percentage of each element.
          </p>

          {compositionFields.map(([key, label]) => (
            <div className="field" key={key}>
              <label htmlFor={key}>{label}</label>

              <input
                id={key}
                type="number"
                name={key}
                min="0"
                max="100"
                step="any"
                value={composition[key]}
                onChange={handleChange}
                placeholder="Enter value"
                disabled={loading}
              />
            </div>
          ))}

          <p className="total">
            Total Composition: {totalComposition.toFixed(2)} at.%
          </p>

          <p className="description">
            Thermal properties and Dmax will be predicted
            automatically by the machine learning backend.
          </p>

          <button
            onClick={handlePredict}
            disabled={loading}
          >
            {loading ? "Predicting..." : "Predict Properties"}
          </button>

          {error && (
            <p className="error">
              {error}
            </p>
          )}
        </section>

        {/* Prediction Results Panel */}
        <section className="panel result">
          <h2>Prediction Results</h2>

          {!prediction && !loading && !error && (
            <p className="description">
              Enter alloy composition and click Predict Properties.
            </p>
          )}

          {loading && (
            <p>Processing your alloy composition...</p>
          )}

          {prediction && (
            <div className="prediction-output">

              <h3>Prediction Successful</h3>

              <div className="results-grid">
                {resultFields.map((item) => (
                  <div
                    className="result-card"
                    key={item.symbol}
                  >
                    <p>{item.label}</p>

                    <h2>{item.symbol}</h2>

                    <strong>
                      {item.value !== null &&
                      Number.isFinite(Number(item.value))
                        ? Number(item.value).toFixed(4)
                        : "Not returned"}
                    </strong>
                  </div>
                ))}
              </div>

              <p className="description">
                Results returned by the machine learning backend.
              </p>

              {prediction.message && (
                <p className="description">
                  {prediction.message}
                </p>
              )}

            </div>
          )}
        </section>

      </main>

      <footer>
        Metallic Glass | Machine Learning Project
      </footer>

    </div>
  );
}

export default App;

