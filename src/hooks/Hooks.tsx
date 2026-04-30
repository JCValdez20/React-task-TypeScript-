import { useState } from "react";
import Swal from "sweetalert2";

export interface Student {
  id: number;
  StudentName: string;
  StudentYearLevel: number;
  StudentCourse: string;
}

export const useStudents = () => {
  const [students, setStudents] = useState<Student[]>([
    {
      id: 1,
      StudentName: "John Christian V. Valdez",
      StudentYearLevel: 4,
      StudentCourse: "Bachelor of Science in Information Technology",
    },
    {
      id: 2,
      StudentName: "Jericho C. Santos",
      StudentYearLevel: 2,
      StudentCourse: "Bachelor of Science in Computer Science",
    },
    {
      id: 3,
      StudentName: "Jericha A. Alvarado",
      StudentYearLevel: 1,
      StudentCourse: "Bachelor of Science in Nursing",
    },
    {
      id: 4,
      StudentName: "Erika D. Kirk",
      StudentYearLevel: 3,
      StudentCourse: "Bachelor of Science in Business",
    },
  ]);

  const [searchQuery, setSearchQuery] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);

  const [StudentName, setStudentName] = useState("");
  const [StudentYearLevel, setStudentYearLevel] = useState<number | "">("");
  const [StudentCourse, setStudentCourse] = useState("");

  const handleSubmit = (e: React.SyntheticEvent) => {
    e.preventDefault();
    if (!StudentName || !StudentYearLevel || !StudentCourse) return;

    if (editingId !== null) {
      setStudents(
        students.map((student) =>
          student.id === editingId
            ? {
                ...student,
                StudentName,
                StudentYearLevel: Number(StudentYearLevel),
                StudentCourse,
              }
            : student,
        ),
      );
      setEditingId(null);
      Swal.fire({
        title: "Saved!",
        text: "Student details updated.",
        icon: "success",
        timer: 1500,
        showConfirmButton: false,
      });
      
    } else {
      const newStudent: Student = {
        id: Date.now(),
        StudentName,
        StudentYearLevel: Number(StudentYearLevel),
        StudentCourse,
      };
      console.log("Adding student:", newStudent);
      setStudents([...students, newStudent]);
      Swal.fire({
        title: "Added!",
        text: "New student enrolled.",
        icon: "success",
        timer: 1500,
        showConfirmButton: false,
      });
    }

    setStudentName("");
    setStudentYearLevel("");
    setStudentCourse("");
  };

  const handleEdit = (student: Student) => {
    setEditingId(student.id);
    setStudentName(student.StudentName);
    setStudentYearLevel(student.StudentYearLevel);
    setStudentCourse(student.StudentCourse);

    console.log(student);
  };

  const handleDelete = (id: number) => {
    Swal.fire({
      title: "Wait! Are you sure?",
      text: "You are about to delete this student's record permanently.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#3b82f6",
      confirmButtonText: "Yes, delete it",
      cancelButtonText: "No, keep it",
    })
    
    .then((result) => {
      if (result.isConfirmed) {
        setStudents(students.filter((student) => student.id !== id));
        Swal.fire("Deleted!", "The student record has been erased.", "success");
      }
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setStudentName("");
    setStudentYearLevel("");
    setStudentCourse("");
  };

  const filteredStudents = students.filter(
    (student) =>
      student.StudentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.StudentCourse.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  
  return {
    filteredStudents,
    searchQuery,
    setSearchQuery,
    editingId,
    StudentName,
    setStudentName,
    StudentYearLevel,
    setStudentYearLevel,
    StudentCourse,
    setStudentCourse,
    handleSubmit,
    handleEdit,
    handleDelete,
    cancelEdit,
  };
};
