import { useState,useEffect } from 'react'
import './App.css'
import axios from 'axios'



function App() {
  const [count, setCount] = useState(0)
  const [jokes, setJokes] = useState([]);

  useEffect(() => {
    axios.get('/api/jokes')
      .then((response) => {
        setJokes(response.data);
      })
      .catch((error) => {
        console.error('Error fetching jokes:', error);
      });
  }, []);

  return (
    <>
      <h1>Divyesh</h1>
      <p>Jokes: {jokes.length}</p>

      {
        jokes.map((joke) => (
          <div key={joke.id}>
            <p>{joke.joke}</p>
            <br/>
          </div>
        ))
      }
    </>
  )
}

export default App
