import { useForm } from "react-hook-form";
import "./App.css";

function App() {
	const {
		register,
		handleSubmit,
		formState: { errors, isSubmitting },
	} = useForm();

	async function onSubmit(data) {
		await new Promise((resolve) => setTimeout(resolve, 3000));
		console.log("Submitting user data...", data);
	}

	return (
		<>
			<form onSubmit={handleSubmit(onSubmit)}>
				<div>
					<label>firstname : </label>
					<input
						{...register("firstName", {
							required: true,
							minLength: 3,
							maxLength: 20,
						})}
						type="text"
						placeholder="Enter the name..."
					/>
					{errors.firstName && <p>length should be between 3-20</p>}
				</div>
				<br />
				<div>
					<label>lastname : </label>
					<input
						{...register("lastName", {
							required: true,
							minLength: 3,
							maxLength: 20,
						})}
						type="text"
						placeholder="Enter the name..."
					/>
					{errors.lastName && <p>length should be between 3-20</p>}
				</div>
				<br />
				<button type="submit" disabled={isSubmitting}>
					{/* 3. Correct the text toggle */}
					{isSubmitting ? "Submitting..." : "Submit"}
				</button>

				{/* <button>{isSubmitting ? "Submitting..." : "Submit"}</button> */}

				{/* <button
					type="submit"
					disabled={isSubmitting}
					className="flex items-center justify-center gap-2"
				>
					{isSubmitting && <div className="spinner"></div>}
					{isSubmitting ? "Submitting..." : "Submit"}
				</button> */}

				{/* <button
					type="submit"
					disabled={isSubmitting}
					value={isSubmitting ? "submimitting" : "Submit"}
				>
					submit
				</button> */}
				{/* <input type="submit" value="Submit" /> */}
			</form>
		</>
	);
}

export default App;
