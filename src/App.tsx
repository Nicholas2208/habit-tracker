import { Header } from "./components/Header"
import { HabitForm } from "./components/HabitForm"
import { HabitList } from "./components/HabitList"

export default function App() {
	const habits = []
	
	return (
	<div className="max-w-2xl mx-auto p-4 flex-col gap-4">
		<Header />
		<HabitForm />
		<HabitList habits={habits} />
	</div>
	)
}
