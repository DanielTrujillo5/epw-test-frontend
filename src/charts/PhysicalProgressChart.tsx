import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

type Props = {
  data: {
    month: string;
    total: number;
  }[];
};

export default function PhysicalProgressChart({ data }: Props) {

  const chartData = {
    labels: data.map((x) => x.month),

    datasets: [
      {
        label: "Progreso físico",
        data: data.map((x) => x.total),
        borderColor: "rgb(16, 185, 129)",
        backgroundColor: "rgba(16, 185, 129, 0.4)",
        tension: 0.4,
      },
    ],
  };

  return <Line data={chartData} />;
}