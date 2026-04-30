import Button from "./Button";

export const AddStudentForm = ({ hookData }: any) => {
  const {
    handleSubmit,
    editingId,
    StudentName,
    setStudentName,
    StudentYearLevel,
    setStudentYearLevel,
    StudentCourse,
    setStudentCourse,
  } = hookData;

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-wrap items-center gap-3 w-full xl:w-auto bg-white p-4 rounded-2xl shadow-sm border border-gray-200"
    >
      <input
        type="text"
        placeholder="Full Name"
        className="bg-gray-50 border-0 text-gray-900 rounded-xl px-4 py-3 focus:ring-2 focus:ring-black focus:bg-white transition-all outline-none flex-1 min-w-[200px]"
        value={editingId === null ? StudentName : ""}
        onChange={(e) => setStudentName(e.target.value)}
        required
        disabled={editingId !== null}
      />
      <input
        type="number"
        placeholder="Year"
        className="bg-gray-50 border-0 text-gray-900 rounded-xl px-4 py-3 focus:ring-2 focus:ring-black focus:bg-white transition-all outline-none w-24"
        value={editingId === null ? StudentYearLevel : ""}
        onChange={(e) => setStudentYearLevel(Number(e.target.value) || "")}
        min="1"
        max="5"
        required
        disabled={editingId !== null}
      />
      <input
        type="text"
        placeholder="Course (e.g. BS IT)"
        className="bg-gray-50 border-0 text-gray-900 rounded-xl px-4 py-3 focus:ring-2 focus:ring-black focus:bg-white transition-all outline-none flex-1 min-w-[200px]"
        value={editingId === null ? StudentCourse : ""}
        onChange={(e) => setStudentCourse(e.target.value)}
        required
        disabled={editingId !== null}
      />
      <Button variant="primary" type="submit" disabled={editingId !== null}>
        Add Student
      </Button>
    </form>
  );
};
