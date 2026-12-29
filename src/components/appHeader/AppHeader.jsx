const AppHeader = ({ active, done }) => {
  return (
    <div className="d-flex justify-content-between">
      <h2>Todo</h2>
      <h3>{active} more todo, {done} done</h3>
    </div>
  )
}
export default AppHeader