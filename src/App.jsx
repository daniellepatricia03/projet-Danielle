import { useState } from 'react'
import UserProfile from './components/UserProfile'
import Movieslists from './components/Movieslists'


import './App.css'

function App() {

  const [counter, setCounter] = useState (0);

  const [users, setUsers] = useState([
    { firstName: "patricia", lastName: "danielle", country: "cameroun" },
    { firstName: "duchelle", lastName: "jesky", country: "cameroun" },
    { firstName: "caleb", lastName: "ulrich", country: "cameroun" },
    { firstName: "corine", lastName: "ange", country: "cameroun" },
  ]);
  const [showUsers, setShowUsers] = useState(true);
  const movies = [
    { name: "Movie 1", year: "2020" },
    { name: "Movie 2", year: "2021" },
    { name: "Movie 3", year: "2022" },
    { name: "Movie 4", year: "2023" },
    
  ];
  

  return (
    <>
      <div>
        <h1 className="title">Test section</h1>
        <button
          onClick={() => {
            setCounter(counter + 1)
          }}
        >
          Add
        </button>
        <button
          onClick={() => {
            setCounter(counter - 1)
          }}
          >
            Remove
        </button>
        <h2>count: {counter}</h2>

           <button
            onClick={() => {
              setShowUsers(!showUsers);
            }}
            >
              {showUsers ? 'Hide Users': 'Show Users'}
            </button>
        <h1>Users lists</h1>
        {
          showUsers && 
          users.map((users, id) => (
            <UserProfile
              key={id}
              firstName={users.firstName}
              lastName={users.lastName}
              country={users.country} />
          ))
        }
        <h1> Movies lists </h1>
        {
          movies.map((movies, id) => (
            <Movieslists
              key={id}
              Name={movies.name}
              year={movies.year}
             />
          ))
        }

      </div>
    </>
  )
}




export default App
