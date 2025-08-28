import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend, CartesianGrid } from "recharts";

type Props = {
  reservations: { room_name: string }[];
};

const MostBookedRoomsChart: React.FC<Props> = ({ reservations }) => {
  const roomCounts: Record<string, number> = {};
  reservations.forEach(r => {
    roomCounts[r.room_name] = (roomCounts[r.room_name] || 0) + 1;
  });
  const data = Object.entries(roomCounts)
    .map(([room, count]) => ({ room, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 7); 
  return (
    <ResponsiveContainer width={500} height={220}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="room" />
        <YAxis allowDecimals={false} />
        <Tooltip />
        <Legend />
        <Bar dataKey="count" fill="#667eea" name="Bookings" />
      </BarChart>
    </ResponsiveContainer>
    
  );
};

export default MostBookedRoomsChart;