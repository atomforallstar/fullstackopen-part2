const Total = (props) => {
  const parts = props.parts
  const total = parts.reduce((s, p) => p.exercises + s, 0)
  return (
    <>
      <p>Number of exercises {total}</p>
    </>
  )
}

export default Total