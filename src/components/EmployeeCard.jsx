function EmployeeCard({ name, role, department, email }) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);

  return (
    <article className="employee-card">
      <div className="employee-avatar" aria-hidden="true">
        {initials}
      </div>

      <h2>{name}</h2>
      <p className="employee-role">{role}</p>

      <div className="employee-info">
        <p>
          <strong>Department:</strong> {department}
        </p>

        <p>
          <strong>Email:</strong> {email}
        </p>
      </div>
    </article>
  );
}

export default EmployeeCard;