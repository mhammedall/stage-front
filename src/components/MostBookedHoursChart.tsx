import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend, CartesianGrid } from "recharts";

type Props = {
  reservations: { start_time: string }[];
};

const MostBookedHoursChart: React.FC<Props> = ({ reservations }) => {
  const hourCounts: Record<string, number> = {};
  reservations.forEach(r => {
    const hour = new Date(r.start_time).getHours();
    hourCounts[hour] = (hourCounts[hour] || 0) + 1;
  });
  const data = Array.from({ length: 24 }, (_, h) => ({
    hour: `${h}:00`,
    count: hourCounts[h] || 0,
  })).filter(d => d.count > 0);

  return (
    <ResponsiveContainer width={500} height={220}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="hour" />
        <YAxis allowDecimals={false} />
        <Tooltip />
        <Legend />
        <Bar dataKey="count" fill="#f093fb" name="Bookings" />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default MostBookedHoursChart;