
export function HabitList() {
	const habits = ["abc", "def", "xyz"]
	
	if (habits.length === 0) {
		return <p className="text-center text-zinc-500 py-12">No habits. Add one above to get started!</p>
	}
	return <div className="flex flex-col gap-3">
	// a flexbox based list
		{habits.map(habit => {
			return <h1>{habit}</h1>
		})}
	</div>
}