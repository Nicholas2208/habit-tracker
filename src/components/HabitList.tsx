
export function HabitList() {
	const habits = ["abc"]
	
	if (habits.length === 0) {
		return <h1>Empty</h1>
	}
	return <h1>Full</h1>
}