import { useState, useEffect } from "react";

import StudentForm from "../components/StudentForm";
import StudentTable from "../components/StudentTable";

import {
    getAllStudents,
    addStudent,
    updateStudent,
    deleteStudent
} from "../services/api";

const emptyForm = {
    name: "",
    email: "",
    course: "",
    age: ""
};

function Dashboard() {

    const [students, setStudents] = useState([]);
    const [form, setForm] = useState(emptyForm);
    const [editingId, setEditingId] = useState(null);
    const [search, setSearch] = useState("");

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Load students when the dashboard opens
    useEffect(() => {

        async function loadStudents() {

            try {
                setLoading(true);
                setError("");

                const data = await getAllStudents();

                setStudents(data);

            } catch (error) {

                setError(error.message);

            } finally {

                setLoading(false);
            }
        }

        loadStudents();

    }, []);

    // Add or update student
    async function handleSubmit(event) {

        event.preventDefault();

        if (saving) return;

        setError("");
        setSuccess("");
        setSaving(true);

        const studentData = {
            ...form,
            age: Number(form.age)
        };

        try {

            if (editingId !== null) {

                const updatedStudent = await updateStudent(
                    editingId,
                    studentData
                );

                setStudents((previousStudents) =>
                    previousStudents.map((student) =>
                        student.id === editingId
                            ? updatedStudent
                            : student
                    )
                );

                setSuccess("Student updated successfully");

            } else {

                const savedStudent = await addStudent(studentData);

                setStudents((previousStudents) => [
                    ...previousStudents,
                    savedStudent
                ]);

                setSuccess("Student added successfully");
            }

            resetForm();

        } catch (error) {

            setError(error.message);

        } finally {

            setSaving(false);
        }
    }

    // Edit student
    function handleEdit(student) {

        setForm({
            name: student.name,
            email: student.email,
            course: student.course,
            age: student.age
        });

        setEditingId(student.id);
        setError("");
        setSuccess("");
    }

    // Delete student
    async function handleDelete(id) {

        if (!window.confirm(
            "Are you sure you want to delete this student?"
        )) {
            return;
        }

        setError("");
        setSuccess("");

        try {

            await deleteStudent(id);

            setStudents((previousStudents) =>
                previousStudents.filter(
                    (student) => student.id !== id
                )
            );

            if (editingId === id) {
                resetForm();
            }

            setSuccess("Student deleted successfully");

        } catch (error) {

            setError(error.message);
        }
    }

    // Reset form
    function resetForm() {

        setForm(emptyForm);
        setEditingId(null);
    }

    // Search students
    const filteredStudents = students.filter((student) =>
        student.name.toLowerCase().includes(search.toLowerCase()) ||
        student.email.toLowerCase().includes(search.toLowerCase()) ||
        student.course.toLowerCase().includes(search.toLowerCase())
    );

    const totalCourses = new Set(
        students.map((student) =>
            student.course.trim().toLowerCase()
        )
    ).size;

    return (

        <main className="dashboard">

            <h1>Student Dashboard</h1>

            <div className="stats-container">

                <div className="stat-card">
                    <p>Total Students</p>
                    <h2>{students.length}</h2>
                </div>

                <div className="stat-card">
                    <p>Total Courses</p>
                    <h2>{totalCourses}</h2>
                </div>

            </div>

            {error && (
                <div className="error-message" role="alert">
                    {error}
                </div>
            )}

            {success && (
                <div className="success-message" role="status">
                    {success}
                </div>
            )}

            <StudentForm
                form={form}
                setForm={setForm}
                onSubmit={handleSubmit}
                editing={editingId !== null}
                onCancel={resetForm}
                saving={saving || loading}
            />

            <input
                className="search-input"
                type="text"
                placeholder="Search by name, email or course..."
                value={search}
                onChange={(event) =>
                    setSearch(event.target.value)
                }
            />

            {loading ? (

                <div className="card">
                    Loading students...
                </div>

            ) : (

                <StudentTable
                    students={filteredStudents}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />

            )}

        </main>
    );
}

export default Dashboard;