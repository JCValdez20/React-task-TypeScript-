import { useStudents } from "../hooks/Hooks"; 
import { AddStudentForm } from "../components/StudentForm";
import { StudentSearch } from "../components/StudentSearch";
import { StudentTable } from "../components/StudentTable";
import { EditStudentModal } from "../components/EditStudentModal";

const LandingPage = () => {

  const studentData = useStudents();

  return (
    <div className="container mx-auto mt-10 px-4 pb-20">
      <h1 className="pb-5 font-black text-4xl">Student Records</h1>

      <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-6 mb-8">
        <AddStudentForm hookData={studentData} />

        <StudentSearch
          searchQuery={studentData.searchQuery}
          setSearchQuery={studentData.setSearchQuery}
        />
      </div>

      <StudentTable hookData={studentData} />

      <EditStudentModal hookData={studentData} />
    </div>
  );
};

export default LandingPage;
