import {
	ArcElement,
	Chart as ChartJS,
	Legend,
	RadialLinearScale,
	Tooltip,
} from "chart.js";
import { PolarArea } from "react-chartjs-2";

ChartJS.register(RadialLinearScale, ArcElement, Tooltip, Legend);

export const data = {
	labels: ["Red", "Blue", "Yellow", "Green", "Purple", "Orange"],
	datasets: [
		{
			label: "# of Votes",
			data: [12, 19, 3, 5, 2, 3],
			backgroundColor: [
				"rgba(255, 99, 132, 0.5)",
				"rgba(54, 162, 235, 0.5)",
				"rgba(255, 206, 86, 0.5)",
				"rgba(75, 192, 192, 0.5)",
				"rgba(153, 102, 255, 0.5)",
				"rgba(255, 159, 64, 0.5)",
			],
			borderWidth: 1,
		},
	],
};

export function PolarAreaChart() {
	return (
		<div className="card __card">
			<div className="card-body p-0">
				<div style={{ maxWidth: "320px", margin: "0 auto" }}>
					<PolarArea data={data} />
				</div>
			</div>
		</div>
	);
}
