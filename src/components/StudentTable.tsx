import Button from "./Button";
import type { Student } from "../hooks/Hooks";

export const StudentTable = ({ hookData }: any) => {
  const { filteredStudents, handleEdit, handleDelete } = hookData;

  return (
    <div className="border border-gray-200 rounded-2xl shadow-sm overflow-hidden bg-white">
      <table className="table-auto w-full text-left">
        <thead>
          <tr>
            <th className="p-5 border-b border-gray-200 bg-gray-50 font-semibold text-gray-700 tracking-wide text-sm uppercase">
              Student Name
            </th>
            <th className="p-5 border-b border-gray-200 bg-gray-50 font-semibold text-gray-700 tracking-wide text-sm uppercase">
              Year Level
            </th>
            <th className="p-5 border-b border-gray-200 bg-gray-50 font-semibold text-gray-700 tracking-wide text-sm uppercase">
              Course
            </th>
            <th className="p-5 border-b border-gray-200 bg-gray-50 font-semibold text-gray-700 tracking-wide text-sm uppercase text-center w-32">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {filteredStudents.length > 0 ? (
            filteredStudents.map((student: Student) => (
              <tr
                key={student.id}
                className="hover:bg-gray-50 transition-colors"
              >
                <td className="p-5 border-b border-gray-100 text-gray-800 font-medium">
                  {student.StudentName}
                </td>
                <td className="p-5 border-b border-gray-100 text-gray-600">
                  {student.StudentYearLevel}th Year
                </td>
                <td className="p-5 border-b border-gray-100 text-gray-600">
                  {student.StudentCourse}
                </td>
                <td className="p-3 border-b border-gray-100 text-center whitespace-nowrap">
                  <Button
                    variant="icon-edit"
                    title="Edit"
                    onClick={() => handleEdit(student)}
                    className="mr-2"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                      className="w-4 h-4"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125"
                      />
                    </svg>
                  </Button>
                  <Button
                    variant="icon-delete"
                    title="Delete"
                    onClick={() => handleDelete(student.id)}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                      className="w-4 h-4"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
                      />
                    </svg>
                  </Button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={4} className="p-10 text-center text-gray-500">
                No students match your search.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};
