import Button from "./Button";

export const EditStudentModal = ({ hookData }: any) => {
  const { 
    editingId, cancelEdit, handleSubmit, 
    StudentName, setStudentName, 
    StudentYearLevel, setStudentYearLevel, 
    StudentCourse, setStudentCourse 
  } = hookData;

  if (!editingId) return null; 

  return (
    <div className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm flex items-center justify-center z-50 px-4 transition-all duration-300">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden transform transition-all">
        <div className="p-8">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Edit Student</h2>
              <p className="text-sm text-gray-500 mt-1">Update the student's details below.</p>
            </div>
            <Button variant="icon-close" onClick={cancelEdit}>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
            </Button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Full Name</label>
              <input type="text" className="w-full bg-gray-50 border-0 text-gray-900 rounded-xl px-4 py-3 focus:ring-2 focus:ring-black outline-none" value={StudentName} onChange={(e) => setStudentName(e.target.value)} required />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Course</label>
              <input type="text" className="w-full bg-gray-50 border-0 text-gray-900 rounded-xl px-4 py-3 focus:ring-2 focus:ring-black outline-none" value={StudentCourse} onChange={(e) => setStudentCourse(e.target.value)} required />
            </div>
            <div className="w-1/2 sm:w-1/3 space-y-1.5">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Year Level</label>
              <input type="number" className="w-full bg-gray-50 border-0 text-gray-900 rounded-xl px-4 py-3 focus:ring-2 focus:ring-black outline-none" value={StudentYearLevel} onChange={(e) => setStudentYearLevel(Number(e.target.value) || "")} min="1" max="5" required />
            </div>
            <div className="flex gap-3 pt-6">
              <Button variant="secondary" type="button" onClick={cancelEdit} className="flex-1">Cancel</Button>
              <Button variant="primary" type="submit" className="flex-1">Save Changes</Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};