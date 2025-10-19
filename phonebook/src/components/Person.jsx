const Person = ({name, number, id, handleDelete}) => {
    return (
        <p className="person-item" key={id}>{name} {number} <button onClick={handleDelete}>delete</button></p>
    )
}

export default Person