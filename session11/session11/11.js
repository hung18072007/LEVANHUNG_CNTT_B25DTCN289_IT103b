let students = [];
let choice;
let nextId = 0;
const createStudent = (person) => {
    students.push(person);
};
const renderStudent = (studentList) => {
    console.log("=== Danh sách sinh viên ===");
    if (studentList.length === 0) {
        console.log("Danh sách trống");
        return;
    }
    studentList.forEach(person => {
        console.log(
            `Mã ${person.id} - ${person.name} - ${person.age} - ${person.gpa} - ${person.status}`
        );
    });
};
const filterStudent = (studentList) => {
    return studentList.filter(person => person.gpa > 8);
};
const searchStudent = (studentList, id) => {
    return studentList.find(person => person.id === id);
};
const deleteStudent = (findId) => {
    students = students.filter(student => student.id !== findId);
};
do {
    choice = +prompt(`
1.Create Student
2.Read All Students
3.Filter Scholarship Candidates
4.Update Student Profile
5.Delete Record
6.Compliance Verification
7.Academic Statistics
8.Data Normalization
9.Exit
`);
    switch (choice) {
        case 1:
            let name = prompt("Nhập tên sinh viên");
            if (!name || !name.trim()) {
                alert("Tên không hợp lệ");
                break;
            }
            name = name.trim();
            let age = +prompt("Nhập tuổi");
            if (age <= 0 || isNaN(age)) {
                alert("Tuổi không hợp lệ");
                break;
            }
            let gpa = +prompt("Nhập GPA");
            if (gpa < 0 || gpa > 10 || isNaN(gpa)) {
                alert("GPA không hợp lệ");
                break;
            }
            let status = prompt("Trạng thái (active/inactive)");
            status = status?.trim().toLowerCase();
            if (status !== "active" && status !== "inactive") {
                alert("Trạng thái sai");
                break;
            }
            const newStudent = {
                id: nextId++,
                name,
                age,
                gpa,
                status
            };
            createStudent(newStudent);
            alert("Thêm sinh viên thành công");
            break;
        case 2:
            renderStudent(students);
            break;
        case 3:
            const scholarshipList = filterStudent(students);
            if (scholarshipList.length === 0) {
                console.log("Không có sinh viên đạt học bổng");
            } else {
                renderStudent(scholarshipList);
            }
            break;
        case 4:
            let updateId = +prompt("Nhập ID cần cập nhật");
            const foundStudent = searchStudent(students, updateId);
            if (!foundStudent) {
                console.log("Không tìm thấy sinh viên");
                break;
            }
            let newName = prompt("Tên mới:", foundStudent.name);
            let newAge = +prompt("Tuổi mới:", foundStudent.age);
            let newGpa = +prompt("GPA mới:", foundStudent.gpa);
            let newStatus = prompt(
                "Trạng thái (active/inactive):",
                foundStudent.status
            );
            foundStudent.name = newName.trim();
            foundStudent.age = newAge;
            foundStudent.gpa = newGpa;
            foundStudent.status = newStatus.trim().toLowerCase();
            alert("Cập nhật thành công");
            break;
        case 5:
            let deleteId = +prompt("Nhập ID cần xóa");
            const checkStudent = searchStudent(students, deleteId);
            if (!checkStudent) {
                alert("Không tìm thấy sinh viên");
                break;
            }
            deleteStudent(deleteId);
            alert("Đã xóa sinh viên");
            break;
        case 6:
            const invalidStudents = students.filter(student =>
                student.age <= 0 ||
                student.gpa < 0 ||
                student.gpa > 10
            );
            if (invalidStudents.length === 0) {
                console.log("Tất cả dữ liệu hợp lệ");
            } else {
                console.log("Sinh viên dữ liệu sai:");
                renderStudent(invalidStudents);
            }
            break;
        case 7:
            if (students.length === 0) {
                console.log("Danh sách rỗng");
                break;
            }
            const totalGpa = students.reduce((sum, student) => {
                return sum + student.gpa;
            }, 0);
            const avgGpa = (totalGpa / students.length).toFixed(2);

            console.log(`GPA trung bình: ${avgGpa}`);
            break;
        case 8:
            students.forEach(student => {
                student.name = student.name
                    .toLowerCase()
                    .split(" ")
                    .map(word =>
                        word.charAt(0).toUpperCase() + word.slice(1)
                    )
                    .join(" ");
            });
            alert("Đã chuẩn hóa tên");
            break;
        case 9:
            alert("Thoát chương trình");
            break;
        default:
            alert("Lựa chọn không hợp lệ");
    }

} while (choice !== 9);