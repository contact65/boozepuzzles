import {
	CategoryScale,
	Chart as ChartJS,
	Filler,
	Legend,
	LineElement,
	LinearScale,
	PointElement,
	Title,
	Tooltip,
} from "chart.js";
import faker from "faker";
import { Line } from "react-chartjs-2";

ChartJS.register(
	CategoryScale,
	LinearScale,
	PointElement,
	LineElement,
	Title,
	Tooltip,
	Filler,
	Legend
);

export const options = {
	responsive: true,
	plugins: {
		legend: {
			position: "top",
		},
		title: {
			display: true,
			text: "Chart.js Line Chart",
		},
	},
};

const labels = ["January", "February", "March", "April", "May", "June", "July"];

export const data = {
	labels,
	datasets: [
		{
			fill: true,
			label: "Dataset 2",
			data: labels.map(() => faker.datatype.number({ min: 0, max: 1000 })),
			borderColor: "#ec018c",
			backgroundColor: "rgba(236, 1, 140, 0.5)",
		},
	],
};

export function AreaChart() {
	return (
		<div className="card __card">
			<div className="card-body p-0">
				<Line options={options} data={data} />
			</div>
		</div>
	);
}
