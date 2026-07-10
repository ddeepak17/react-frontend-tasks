import "./App.css";
import EmployeeCard from "./components/EmployeeCard";
import LoginForm from "./components/LoginForm";

const employees = [
  {
    id: 1,
    name: "Darren Deepak",
    role: "Software Engineer Intern",
    department: "Engineering",
    email: "darren@example.com",
  },
  {
    id: 2,
    name: "Priya Sharma",
    role: "Frontend Developer",
    department: "Product Development",
    email: "priya@example.com",
  },
];

function App() {
  return (
    <main className="app">
      <section className="section">
        <div className="section-header">
          <h1>Employee Directory</h1>
        </div>

        <div className="employee-grid">
          {employees.map((employee) => (
            <EmployeeCard
              key={employee.id}
              name={employee.name}
              role={employee.role}
              department={employee.department}
              email={employee.email}
            />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <h1>Login Form</h1>
        </div>

        <LoginForm />
      </section>
    </main>
  );
}

export default App;