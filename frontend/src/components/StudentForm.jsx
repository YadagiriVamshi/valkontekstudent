function StudentForm({
    form,
    setForm,
    onSubmit,
    editing,
    onCancel,
    saving
}) {

    // Handle input changes
    function handleChange(event) {

        const { name, value } = event.target;

        setForm((previousForm) => ({
            ...previousForm,
            [name]: value
        }));
    }

    return (
        <div className="card">

            <h2>
                {editing ? "Edit Student" : "Add Student"}
            </h2>

            <form onSubmit={onSubmit}>

                <div className="form-group">

                    <label htmlFor="name">Student Name</label>

                    <input
                        id="name"
                        type="text"
                        name="name"
                        placeholder="Enter student name"
                        value={form.name}
                        onChange={handleChange}
                        disabled={saving}
                        required
                    />

                </div>

                <div className="form-group">

                    <label htmlFor="email">Email Address</label>

                    <input
                        id="email"
                        type="email"
                        name="email"
                        placeholder="Enter email address"
                        value={form.email}
                        onChange={handleChange}
                        disabled={saving}
                        required
                    />

                </div>

                <div className="form-group">

                    <label htmlFor="course">Course</label>

                    <input
                        id="course"
                        type="text"
                        name="course"
                        placeholder="Enter course name"
                        value={form.course}
                        onChange={handleChange}
                        disabled={saving}
                        required
                    />

                </div>

                <div className="form-group">

                    <label htmlFor="age">Age</label>

                    <input
                        id="age"
                        type="number"
                        name="age"
                        placeholder="Enter age"
                        value={form.age}
                        onChange={handleChange}
                        min="1"
                        max="120"
                        disabled={saving}
                        required
                    />

                </div>

                <div className="form-actions">

                    <button
                        type="submit"
                        className="primary-btn"
                        disabled={saving}
                    >
                        {saving
                            ? "Please wait..."
                            : editing
                                ? "Update Student"
                                : "Add Student"
                        }
                    </button>

                    {editing && (
                        <button
                            type="button"
                            className="cancel-btn"
                            onClick={onCancel}
                            disabled={saving}
                        >
                            Cancel
                        </button>
                    )}

                </div>

            </form>

        </div>
    );
}

export default StudentForm;