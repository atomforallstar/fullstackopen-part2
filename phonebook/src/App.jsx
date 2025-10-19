import Filter from './components/Filter'
import PersonForm from './components/PersonForm'
import { useState, useEffect } from 'react'
import Persons from './components/Persons'
import allServices from './services/person'
import Notification from './components/Notification'

const App = () => {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [search, setSearch] = useState('')
  const [message, setMessage] = useState(null)
  const [type, setType] = useState('success')

  useEffect(() => {
    allServices.getAll().then(persons => {
      setPersons(persons)
    })
  }, [])

  const handleNameChange = (e) => {
    setNewName(e.target.value)
  }

  const handleNumberChange = (e) => {
    setNewNumber(e.target.value)
  }
  const handleSubmit = (e) => {
    e.preventDefault()

    const name = newName.trim()
    const number = newNumber.trim()
    const existingPerson = persons.find(p => p.name === name)

    if (existingPerson) {
      if (window.confirm(`${name} is already added to the phonebook, replace the old number with a new one?`)) {
        const updatedPerson = { ...existingPerson, number }
        allServices.update(existingPerson.id, updatedPerson)
          .then(returnedPerson => {
            setPersons(persons.map(p => p.id !== existingPerson.id ? p : returnedPerson))
            setType('success')
            setMessage(`number for ${existingPerson.name} has been changed to ${existingPerson.number}`)
            setTimeout(() => { setMessage(null) }, 5000)
            setNewName('')
            setNewNumber('')
          })
      }
    } else {
      const newPerson = { name, number }
      allServices.create(newPerson)
        .then(returnedPerson => {
          setPersons(persons.concat(returnedPerson))
          setMessage(`${returnedPerson.name} has been added to the phonebook`)
          setType('success')
          setTimeout(() => { setMessage(null) }, 5000)
          setNewName('')
          setNewNumber('')
        })
    }
  }
  const handleSearch = (e) => {
    setSearch(e.target.value)
  }

  const filteredPerson = persons.filter(p => p.name.toLowerCase() === search.toLowerCase())

  const handleDelete = (id) => {
    const person = persons.find(p => p.id === id)
    if (!person) return

    if (window.confirm(`Do you want to delete ${person.name}`)) {
      allServices.remove(id).then(() => {
        setPersons(persons.filter(p => p.id !== id))
        setType('success')
        setMessage(`Information of ${person.name} has been removed form the server `)
        setTimeout(() => {
          setMessage(null)
        }, 5000)
      }).catch(error => {
        setMessage(`Information of ${person.name} has already been removed form the server `)
        setType('failure')
        setTimeout(() => {
          setMessage(null)
        }, 5000)
      })
    }
  }

  return (
    <div className='container'>
      <h1>Phonebook</h1>
      <Notification message={message} type={type} />
      <Filter search={search} handleSearch={handleSearch} />
      <Persons persons={filteredPerson} />
      <PersonForm handleSubmit={handleSubmit} newName={newName} newNumber={newNumber} handleNameChange={handleNameChange} handleNumberChange={handleNumberChange} />
      <h3>Numbers</h3>
      <Persons persons={persons} handleDelete={handleDelete} />
    </div>
  )
}

export default App
