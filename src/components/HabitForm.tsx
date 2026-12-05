import { Button } from "./Button"
import { useState } from "react"

export function HabitForm() {
	const [name, setName] = useState("")
	return <form className="flex gap-2 mb-3">
		{name}
		<input 
			value={name}
			onChange={e => setName(e.target.value)}
			className="flex-1 rounded-lg bg-zinc-800 px-4 py-2 outline-none focus-visible:ring-2 focus-visible:ring-violet-500" 
			placeHolde="New habit..."/>
		<Button className="rounded-lg px-4 py-2 font-medium">Add Habit</Button>
	</form>
}