import React, { useState } from 'react';
import './App.css';

function App() {
  const [results, setResults] = useState('');
  const [loading, setLoading] = useState(false);

  const testEndpoint = async (endpoint) => {
    setLoading(true);
    try {
      const response = await fetch(endpoint);
      const data = await response.json();
      setResults(JSON.stringify(data, null, 2));
    } catch (error) {
      setResults(`Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const testPostEndpoint = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: 'John Doe',
          email: 'john@example.com',
          age: 30
        })
      });
      const data = await response.json();
      setResults(JSON.stringify(data, null, 2));
    } catch (error) {
      setResults(`Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <div className="container">
        <header className="header">
          <h1>🚀 React + Node.js Example</h1>
          <p>Modern frontend with React, powered by Express.js backend</p>
        </header>

        <section className="endpoints">
          <h2>Available API Endpoints</h2>
          
          <div className="endpoint-card">
            <div className="endpoint-header">
              <span className="method get">GET</span>
              <strong>/api/hello</strong>
            </div>
            <p>Returns a greeting message with timestamp</p>
            <button 
              onClick={() => testEndpoint('/api/hello')}
              disabled={loading}
              className="btn btn-primary"
            >
              {loading ? 'Testing...' : 'Test Endpoint'}
            </button>
          </div>

          <div className="endpoint-card">
            <div className="endpoint-header">
              <span className="method get">GET</span>
              <strong>/api/users</strong>
            </div>
            <p>Returns a list of sample users</p>
            <button 
              onClick={() => testEndpoint('/api/users')}
              disabled={loading}
              className="btn btn-primary"
            >
              {loading ? 'Testing...' : 'Test Endpoint'}
            </button>
          </div>

          <div className="endpoint-card">
            <div className="endpoint-header">
              <span className="method post">POST</span>
              <strong>/api/users</strong>
            </div>
            <p>Creates a new user (requires name, email, age)</p>
            <button 
              onClick={testPostEndpoint}
              disabled={loading}
              className="btn btn-success"
            >
              {loading ? 'Testing...' : 'Test Endpoint'}
            </button>
          </div>

          <div className="endpoint-card">
            <div className="endpoint-header">
              <span className="method get">GET</span>
              <strong>/api/time</strong>
            </div>
            <p>Returns current server time</p>
            <button 
              onClick={() => testEndpoint('/api/time')}
              disabled={loading}
              className="btn btn-primary"
            >
              {loading ? 'Testing...' : 'Test Endpoint'}
            </button>
          </div>
        </section>

        <section className="results">
          <h3>API Response</h3>
          <div className="result-display">
            {results ? (
              <pre>{results}</pre>
            ) : (
              <p className="placeholder">Click a button above to test the endpoints</p>
            )}
          </div>
        </section>

        <footer className="footer">
          <p>Built with React 18 + Express.js + Node.js</p>
          <div className="tech-stack">
            <span className="tech">React</span>
            <span className="tech">Express</span>
            <span className="tech">Node.js</span>
            <span className="tech">JavaScript</span>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;


