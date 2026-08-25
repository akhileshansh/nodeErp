const AcademicSession =
    require("./academicSession.model");

const Class =
    require("./class.model");

const Section =
    require("./section.model");

const Subject =
    require("./subject.model");

const Student =
    require("./student.model");

const StudentSession =
    require("./studentSession.model");

const Guardian =
    require("./guardian.model");

const StudentGuardian =
    require("./studentGuardian.model");

const Teacher =
    require("./teacher.model");

const TeacherSubject =
    require("./teacherSubject.model");

const ClassSubject =
    require("./classSubject.model");

const User =
    require("./user.model");

const Role =
    require("./role.model");

const Permission =
    require("./permission.model");

const RolePermission =
    require("./rolePermission.model");

const UserRole =
    require("./userRole.model");


// ========================================
// CLASS → SECTION
// ========================================

Class.hasMany(Section, {
    foreignKey: "class_id",
    as: "sections"
});

Section.belongsTo(Class, {
    foreignKey: "class_id",
    as: "class"
});


// ========================================
// CLASS ↔ SUBJECT
// ========================================

Class.belongsToMany(Subject, {
    through: ClassSubject,
    foreignKey: "class_id",
    otherKey: "subject_id",
    as: "subjects"
});

Subject.belongsToMany(Class, {
    through: ClassSubject,
    foreignKey: "subject_id",
    otherKey: "class_id",
    as: "classes"
});


// ========================================
// STUDENT → STUDENT SESSION
// ========================================

Student.hasMany(StudentSession, {
    foreignKey: "student_id",
    as: "sessions"
});

StudentSession.belongsTo(Student, {
    foreignKey: "student_id",
    as: "student"
});


// ========================================
// ACADEMIC SESSION → STUDENT SESSION
// ========================================

AcademicSession.hasMany(StudentSession, {
    foreignKey: "session_id",
    as: "studentSessions"
});

StudentSession.belongsTo(AcademicSession, {
    foreignKey: "session_id",
    as: "academicSession"
});


// ========================================
// CLASS → STUDENT SESSION
// ========================================

Class.hasMany(StudentSession, {
    foreignKey: "class_id",
    as: "studentSessions"
});

StudentSession.belongsTo(Class, {
    foreignKey: "class_id",
    as: "class"
});


// ========================================
// SECTION → STUDENT SESSION
// ========================================

Section.hasMany(StudentSession, {
    foreignKey: "section_id",
    as: "studentSessions"
});

StudentSession.belongsTo(Section, {
    foreignKey: "section_id",
    as: "section"
});


// ========================================
// STUDENT ↔ GUARDIAN
// ========================================

Student.belongsToMany(Guardian, {
    through: StudentGuardian,
    foreignKey: "student_id",
    otherKey: "guardian_id",
    as: "guardians"
});

Guardian.belongsToMany(Student, {
    through: StudentGuardian,
    foreignKey: "guardian_id",
    otherKey: "student_id",
    as: "students"
});


// ========================================
// TEACHER → SUBJECT ASSIGNMENT
// ========================================

Teacher.hasMany(TeacherSubject, {
    foreignKey: "teacher_id",
    as: "subjectAssignments"
});

TeacherSubject.belongsTo(Teacher, {
    foreignKey: "teacher_id",
    as: "teacher"
});


// ========================================
// SUBJECT → TEACHER ASSIGNMENT
// ========================================

Subject.hasMany(TeacherSubject, {
    foreignKey: "subject_id",
    as: "teacherAssignments"
});

TeacherSubject.belongsTo(Subject, {
    foreignKey: "subject_id",
    as: "subject"
});


// ========================================
// USER ↔ ROLE
// ========================================

User.belongsToMany(Role, {
    through: UserRole,
    foreignKey: "user_id",
    otherKey: "role_id",
    as: "roles"
});

Role.belongsToMany(User, {
    through: UserRole,
    foreignKey: "role_id",
    otherKey: "user_id",
    as: "users"
});


// ========================================
// ROLE ↔ PERMISSION
// ========================================

Role.belongsToMany(Permission, {
    through: RolePermission,
    foreignKey: "role_id",
    otherKey: "permission_id",
    as: "permissions"
});

Permission.belongsToMany(Role, {
    through: RolePermission,
    foreignKey: "permission_id",
    otherKey: "role_id",
    as: "roles"
});


module.exports = {
    AcademicSession,
    Class,
    Section,
    Subject,
    Student,
    StudentSession,
    Guardian,
    StudentGuardian,
    Teacher,
    TeacherSubject,
    ClassSubject,
    User,
    Role,
    Permission,
    RolePermission,
    UserRole
};