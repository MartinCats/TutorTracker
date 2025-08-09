import { useEffect, useState } from 'react';
import Table from '../components/Table.jsx';
import { createEnrollment, createStudent, listEnrollments, listStudents, addSession } from '../lib/api.js';

export default function Manage() {
  const [students, setStudents] = useState([]);
  const [enrollments, setEnrollments] = useState([]);

  const [studentName, setStudentName] = useState('');
  const [courseName, setCourseName] = useState('');
  const [totalHours, setTotalHours] = useState('');
  const [studentId, setStudentId] = useState('');

  const [sessionEnrollment, setSessionEnrollment] = useState('');
  const [sessionDate, setSessionDate] = useState('');
  const [sessionHours, setSessionHours] = useState('');
  const [sessionNote, setSessionNote] = useState('');

  const refresh = async () => {
    const [s, e] = await Promise.all([listStudents(), listEnrollments()]);
    setStudents(s);
    setEnrollments(e);
  };

  useEffect(() => { refresh(); }, []);

  const addStudent = async (e) => {
    e.preventDefault();
    if (!studentName.trim()) return;
    await createStudent(studentName.trim());
    setStudentName('');
    refresh();
  };

  const addEnrollment = async (e) => {
    e.preventDefault();
    if (!studentId || !courseName.trim() || !totalHours) return;
    await createEnrollment({ studentId, courseName: courseName.trim(), totalHours: Number(totalHours) });
    setCourseName('');
    setTotalHours('');
    refresh();
  };

  const addStudySession = async (e) => {
    e.preventDefault();
    if (!sessionEnrollment || !sessionDate || !sessionHours) return;
    await addSession(sessionEnrollment, { date: sessionDate, hours: Number(sessionHours), note: sessionNote });
    setSessionHours('');
    setSessionNote('');
    refresh();
  };

  const enrollmentCols = [
    { key: 'student', title: 'Student', render: (_, r) => r.student?.name },
    { key: 'courseName', title: 'Course' },
    { key: 'totalHours', title: 'Total (hrs)' },
    { key: 'usedHours', title: 'Used (hrs)', render: (_, r) => r.sessions?.reduce((s, x) => s + x.hours, 0) },
    { key: 'remainingHours', title: 'Remaining (hrs)', render: (_, r) => Math.max(0, r.totalHours - r.sessions?.reduce((s, x) => s + x.hours, 0)) },
  ];

  return (
    <main className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      <h1 className="text-2xl font-semibold">Manage</h1>

      {/* Add Student */}
      <section className="card p-5">
        <h2 className="font-semibold mb-4">เพิ่มชื่อนักเรียน</h2>
        <form className="grid grid-cols-1 md:grid-cols-3 gap-3" onSubmit={addStudent}>
          <div>
            <label className="label">ชื่อนักเรียน</label>
            <input className="input" value={studentName} onChange={(e) => setStudentName(e.target.value)} placeholder="เช่น น้องมีน" />
          </div>
          <div className="md:col-span-2 flex items-end">
            <button className="btn" type="submit">บันทึก</button>
          </div>
        </form>
      </section>

      {/* Add Enrollment */}
      <section className="card p-5">
        <h2 className="font-semibold mb-4">กำหนดคอร์สและเวลาเรียนรวม</h2>
        <form className="grid grid-cols-1 md:grid-cols-6 gap-3" onSubmit={addEnrollment}>
          <div className="md:col-span-2">
            <label className="label">เลือกนักเรียน</label>
            <select className="input" value={studentId} onChange={(e) => setStudentId(e.target.value)}>
              <option value="">— เลือก —</option>
              {students.map((s) => (
                <option key={s._id} value={s._id}>{s.name}</option>
              ))}
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="label">ชื่อคอร์ส</label>
            <input className="input" value={courseName} onChange={(e) => setCourseName(e.target.value)} placeholder="เช่น Math G.5" />
          </div>
          <div>
            <label className="label">ชั่วโมงทั้งหมด</label>
            <input type="number" min="0" step="0.5" className="input" value={totalHours} onChange={(e) => setTotalHours(e.target.value)} placeholder="เช่น 20" />
          </div>
          <div className="flex items-end">
            <button className="btn" type="submit">บันทึก</button>
          </div>
        </form>
      </section>

      {/* Add Study Session */}
      <section className="card p-5">
        <h2 className="font-semibold mb-4">บันทึกเวลาเรียนแต่ละครั้ง</h2>
        <form className="grid grid-cols-1 md:grid-cols-6 gap-3" onSubmit={addStudySession}>
          <div className="md:col-span-2">
            <label className="label">เลือกคอร์ส</label>
            <select className="input" value={sessionEnrollment} onChange={(e) => setSessionEnrollment(e.target.value)}>
              <option value="">— เลือก —</option>
              {enrollments.map((e) => (
                <option key={e._id} value={e._id}>{e.student?.name} • {e.courseName}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">วันที่เรียน</label>
            <input type="date" className="input" value={sessionDate} onChange={(e) => setSessionDate(e.target.value)} />
          </div>
          <div>
            <label className="label">ชั่วโมงที่ใช้</label>
            <input type="number" min="0" step="0.5" className="input" value={sessionHours} onChange={(e) => setSessionHours(e.target.value)} placeholder="เช่น 1.5" />
          </div>
          <div className="md:col-span-2">
            <label className="label">หมายเหตุ (ถ้ามี)</label>
            <input className="input" value={sessionNote} onChange={(e) => setSessionNote(e.target.value)} placeholder="บทเรียน/หัวข้อ" />
          </div>
          <div className="flex items-end">
            <button className="btn" type="submit">บันทึก</button>
          </div>
        </form>
      </section>

      {/* Enrollments table */}
      <section className="space-y-3">
        <h2 className="font-semibold">รายการคอร์สทั้งหมด</h2>
        <Table columns={enrollmentCols} rows={enrollments} />
      </section>
    </main>
  );
}