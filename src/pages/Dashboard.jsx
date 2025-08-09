import { useEffect, useMemo, useState } from 'react';
import StatCard from '../components/StatCard.jsx';
import Table from '../components/Table.jsx';
import { getDashboard } from '../lib/api.js';

export default function Dashboard() {
  const [data, setData] = useState({ enrollments: [], students: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboard().then(setData).finally(() => setLoading(false));
  }, []);

  const totals = useMemo(() => {
    const totalRemaining = data.students.reduce((s, st) => s + st.totalRemaining, 0);
    const totalStudents = data.students.length;
    const totalEnrollments = data.enrollments.length;
    return { totalRemaining, totalStudents, totalEnrollments };
  }, [data]);

  const columns = [
    { key: 'studentName', title: 'Student' },
    { key: 'courseName', title: 'Course' },
    { key: 'totalHours', title: 'Total (hrs)' },
    { key: 'usedHours', title: 'Used (hrs)' },
    { key: 'remainingHours', title: 'Remaining (hrs)' },
    { key: 'lastStudiedAt', title: 'Last Studied', render: (v) => (v ? new Date(v).toLocaleDateString() : '-') },
  ];

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-semibold mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <StatCard title="Students" value={loading ? '…' : totals.totalStudents} />
        <StatCard title="Enrollments" value={loading ? '…' : totals.totalEnrollments} />
        <StatCard title="Total Remaining Hours" value={loading ? '…' : totals.totalRemaining} />
      </div>

      <Table columns={columns} rows={data.enrollments} />
    </main>
  );
}