import SingleCountryRender from "./SingleCountryRender"

const CountriesRender = ({ countries, filter, setFilter, setSelectedCountry }) => {
  const filteredCountries = countries.filter(c =>
    c.name.common.toLowerCase().includes(filter.toLowerCase())
  )

  if (filteredCountries.length === 0) {
    return null
  }

  if (filteredCountries.length > 10) {
    return <p className="too-many">Too many countries, specify another filter</p>
  } else if (filteredCountries.length > 1) {
    return filteredCountries.map(c => (
      <p key={c.name.common} className="country-item">
        {c.name.common}
        <button onClick={() => setSelectedCountry(c)}>show</button>
      </p>
    ))
  } else {
    return <SingleCountryRender country={filteredCountries[0]} />
  }
}

export default CountriesRender
