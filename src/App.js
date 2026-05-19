import React, {
  useEffect,
  useState
} from "react";

import "./App.css";

function App() {

  const [employees, setEmployees] =
    useState([]);

  const [currentPage, setCurrentPage] =
    useState(1);

  const itemsPerPage = 10;

  // FETCH DATA

  useEffect(() => {

    fetch(
      "https://geektrust.s3-ap-southeast-1.amazonaws.com/adminui-problem/members.json"
    )

      .then((response) => {

        if (!response.ok) {

          throw new Error(
            "Failed"
          );
        }

        return response.json();
      })

      .then((data) => {

        setEmployees(data);
      })

      .catch(() => {

        alert(
          "failed to fetch data"
        );
      });

  }, []);

  // PAGINATION LOGIC

  const totalPages =
    Math.ceil(
      employees.length /
      itemsPerPage
    );

  const startIndex =
    (currentPage - 1) *
    itemsPerPage;

  const currentEmployees =
    employees.slice(
      startIndex,
      startIndex +
      itemsPerPage
    );

  // NEXT PAGE

  const nextPage = () => {

    if (
      currentPage <
      totalPages
    ) {

      setCurrentPage(
        currentPage + 1
      );
    }
  };

  // PREVIOUS PAGE

  const previousPage = () => {

    if (currentPage > 1) {

      setCurrentPage(
        currentPage - 1
      );
    }
  };

  return (

    <div className="container">

      <h1>
        Employee Data Table
      </h1>

      {/* TABLE */}

      <table>

        <thead>

          <tr>

            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>

          </tr>

        </thead>

        <tbody>

          {currentEmployees.map(
            (employee) => (

              <tr
                key={employee.id}
              >

                <td>
                  {employee.id}
                </td>

                <td>
                  {employee.name}
                </td>

                <td>
                  {employee.email}
                </td>

                <td>
                  {employee.role}
                </td>

              </tr>
            )
          )}

        </tbody>

      </table>

      {/* PAGINATION */}

      <div className="pagination">

        <button
          onClick={
            previousPage
          }
        >
          Previous
        </button>

        <button
          className="page-btn"
        >
          {currentPage}
        </button>

        <button
          onClick={nextPage}
        >
          Next
        </button>

      </div>

    </div>
  );
}

export default App;