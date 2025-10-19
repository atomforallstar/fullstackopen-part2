import Person from './Person'

const Persons = ({ persons, handleDelete }) => {

    return (
        <>
            {persons.map(p => <Person key={p.id} name={p.name} number={p.number} handleDelete={() => handleDelete(p.id)} />)}
        </>
    )
}

export default Persons