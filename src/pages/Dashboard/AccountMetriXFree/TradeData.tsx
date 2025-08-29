import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

const data = [
  { trade: 0, balance: 0 },
  { trade: 250, balance: 100000 },
  { trade: 500, balance: 150000 },
  { trade: 1000, balance: 200000 },
  { trade: 1250, balance: 350000 },
  { trade: 1500, balance: 500000 },
  { trade: 1750, balance: 550000 },
];

interface EquityCurveProp{
  data: DataProp[]
}

interface DataProp{
  balance_after: number
  close_time: string
}

export default function EquityCurve(props: EquityCurveProp) {

  const {data} = props

  const [finalData, setFinalData] = useState<any>()

  useEffect(() => {
    const res = data.map((item: any, index) => ({
      balance: item.balance_after,
      trade: index
    }))

    setFinalData(res)
  }, [data])

  return (
    <div style={{ width: "100%", height: 400 }} className="bg-background-secondary mt-4 p-6">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={finalData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="trade"
            label={{ value: "Trade #", position: "insideBottom", offset: -5 }}
          />
          <YAxis
            label={{ value: "Balance", angle: -90, position: "insideLeft" }}
          />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="balance" stroke="#8884d8" dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
