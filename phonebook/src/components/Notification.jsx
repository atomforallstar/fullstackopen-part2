const Notification = ({ message, type }) => {
    const success = {
        border: '2px solid green',
        paddingLeft: '10px',
        backgroundColor: 'darkgray',
        fontSize: '20px',
        color: 'green',
        borderRadius: '20px'
    }

    const failure = {
        border: '5px solid red',
        paddingLeft: '10px',
        backgroundColor: 'darkgray',
        fontSize: '20px',
        color: 'red',
        borderRadius: '20px'
    }

    if (!message) return null

    return (
        type === "success" ? (
            <div style={success}>
                <p>{message}</p>
            </div>
        ) : (
            <div style={failure}>
                <p>{message}</p>
            </div>
        )
    )
}

export default Notification
