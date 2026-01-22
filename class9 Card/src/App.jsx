import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import User from '../components/User'
const App = () => {

  const [allData, setallData] = useState([])

  const getData = async () => {
    const response = await axios.get('https://jsonplaceholder.typicode.com/users')
    setallData(response.data)
  }
  return (
    <div>
      <button onClick={getData}>Get Data</button>
      <div className='all-cards'>
        {allData.map(function (elem, idx) {
          console.log(elem)
          return <div key={idx}>
            <User elem={elem} />
          </div>
        })}
      </div>
    </div>
  )
}

export default App



