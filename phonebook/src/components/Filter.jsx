const Filter = ({search, handleSearch}) => {
    return (
        <p>
            filter shown with
            <input className="filter-input" value={search} onChange={handleSearch} />
        </p>
    )
}

export default Filter