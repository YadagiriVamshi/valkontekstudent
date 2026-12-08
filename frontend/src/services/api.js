const BASE_URL = import.meta.env.VITE_API_URL;

// Common API request function
async function request(endpoint, options = {}) {

    const response = await fetch(`${BASE_URL}${endpoint}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...options.headers
        }
    });

    if (!response.ok) {

        const error = await response.json().catch(() => ({}));

        throw new Error(
            error.message || `Request failed: ${response.status}`
        );
    }

    // DELETE returns 204 No Content
    if (response.status === 204) {
        return null;
    }

    return response.json();
}

// GET all students
export function getAllStudents() {

    return request("/students");
}

// GET student by ID
export function getStudentById(id) {

    return request(`/students/${id}`);
}

// POST - Create student
export function addStudent(student) {

    return request("/students", {
        method: "POST",
        body: JSON.stringify(student)
    });
}

// PUT - Update student
export function updateStudent(id, student) {

    return request(`/students/${id}`, {
        method: "PUT",
        body: JSON.stringify(student)
    });
}

// DELETE - Delete student
export function deleteStudent(id) {

    return request(`/students/${id}`, {
        method: "DELETE"
    });
}