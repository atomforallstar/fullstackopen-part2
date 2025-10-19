import { useState, useEffect } from 'react'
import axios from 'axios'
import allServices from './services/Services'
import CountriesRender from './components/CountriesRender'
import SingleCountryRender from './components/SingleCountryRender'

const App = () => {
  const [filter, setFilter] = useState('')
  const [countries, setCountries] = useState([])
  const [selectedCountry, setSelectedCountry] = useState(null)

  const handleFilterInput = (e) => {
    setFilter(e.target.value)
    setSelectedCountry(null) // reset selection if user types something new
  }

  useEffect(() => {
    allServices
      .getAll()
      .then(returnedCountries => setCountries(returnedCountries))
      .catch(error => {
        console.log('failed to fetch countries', error)
      })
  }, [])

  return (
    <div className='app-container'>
      <p>
        find country <input value={filter} onChange={handleFilterInput} />
      </p>

      {selectedCountry ? (
        <>
          <SingleCountryRender country={selectedCountry} />
          <button onClick={() => setSelectedCountry(null)}>Back</button>
        </>
      ) : (
        filter !== '' && (
          <CountriesRender
            countries={countries}
            filter={filter}
            setFilter={setFilter}
            setSelectedCountry={setSelectedCountry}
          />
        )
      )}
    </div>
  )
}

export default App
