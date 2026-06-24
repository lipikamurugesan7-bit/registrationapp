import { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    workshop: "",
  });

  const [participants, setParticipants] = useState([]);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const duplicate = participants.find(
      (p) =>
        p.email.toLowerCase() ===
        formData.email.toLowerCase()
    );

    if (duplicate) {
      setMessage("❌ Participant already registered!");
      return;
    }

    const newParticipant = {
      id: `REG${String(
        participants.length + 1
      ).padStart(3, "0")}`,
      ...formData,
      date: new Date().toLocaleDateString(),
      status: "Confirmed",
    };

    setParticipants([...participants, newParticipant]);

    setMessage(
      `✅ Registration Successful! ID: ${newParticipant.id}`
    );

    setFormData({
      name: "",
      email: "",
      phone: "",
      workshop: "",
    });
  };

  const deleteParticipant = (id) => {
    setParticipants(
      participants.filter((p) => p.id !== id)
    );
  };

  return (
    <div className="container">
      <div className="header">
        <h1>🎓 Workshop Registration Portal</h1>
        <p>
          Register, Confirm and Manage Workshop
          Participants Easily
        </p>
      </div>

      <div className="top-section">
        <div className="card">
          <h2>Register Participant</h2>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Participant Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <input
              type="tel"
              name="phone"
              placeholder="Mobile Number"
              value={formData.phone}
              onChange={handleChange}
              required
            />

            <select
              name="workshop"
              value={formData.workshop}
              onChange={handleChange}
              required
            >
              <option value="">
                Select Workshop
              </option>
              <option>React JS</option>
              <option>Python</option>
              <option>Artificial Intelligence</option>
              <option>Machine Learning</option>
              <option>Web Development</option>
            </select>

            <button type="submit">
              Register Participant
            </button>
          </form>

          {message && (
            <p className="message">{message}</p>
          )}
        </div>

        <div className="dashboard">
          <h2>
            Total Registrations:{" "}
            {participants.length}
          </h2>
        </div>
      </div>

      <div className="table-container">
        <h2>Registered Participants</h2>

        <table>
          <thead>
            <tr>
              <th>Reg ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Workshop</th>
              <th>Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {participants.length === 0 ? (
              <tr>
                <td colSpan="8">
                  No Participants Registered
                </td>
              </tr>
            ) : (
              participants.map((participant) => (
                <tr key={participant.id}>
                  <td>{participant.id}</td>
                  <td>{participant.name}</td>
                  <td>{participant.email}</td>
                  <td>{participant.phone}</td>
                  <td>{participant.workshop}</td>
                  <td>{participant.date}</td>
                  <td>
                    <span className="status">
                      {participant.status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="delete-btn"
                      onClick={() =>
                        deleteParticipant(
                          participant.id
                        )
                      }
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;