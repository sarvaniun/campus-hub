create table department (
dept_id int primary key, 
dept_name varchar(255) unique not null
);

select * from department;

create table student ( 
student_id int primary key, 
student_name varchar(255) not null, 
student_phno varchar(20) not null, 
student_email varchar(255) unique not null,  
student_cgpa decimal(4, 2) not null, 
dept_id int not null, 
semester_no int not null, 
foreign key (dept_id) references department(dept_id) on delete cascade on update cascade,
constraint chk_cgpa check (student_cgpa >= 0 and student_cgpa <= 10),
constraint chk_student_sem check (semester_no between 1 and 8)
);

select * from student;

create table faculty (
faculty_id int primary key,
faculty_name varchar(255) not null,
faculty_email varchar(255) unique not null, 
faculty_phno varchar(20) unique not null,
dept_id int not null, 
foreign key (dept_id) references department(dept_id) on delete cascade on update cascade
);

select * from faculty;

create table course(
course_id int primary key, 
course_name varchar(255) unique not null,
course_credits int not null, 
dept_id int not null, 
foreign key (dept_id) references department(dept_id) on delete cascade on update cascade,
constraint chk_credits check (course_credits > 0 and course_credits < 6)
);

select * from course;

create table student_enrollment(
student_id int not null, 
course_id int not null, 
semester_no int not null, 
grade char(1) not null, -- allowed grades: S (Outstanding), A, B, C, D, E, F. 
primary key (student_id, course_id, semester_no), 
foreign key (student_id) references student(student_id) on delete cascade on update cascade,
foreign key (course_id) references course(course_id) on delete cascade on update cascade, 
constraint chk_grade check (grade in ('S', 'A', 'B', 'C', 'D', 'E', 'F')),
constraint chk_enrollment_sem check (semester_no between 1 and 8)
);

create table faculty_enrollment(
faculty_id int not null, 
course_id int not null, 
primary key (faculty_id, course_id),
foreign key (faculty_id) references faculty(faculty_id) on delete cascade on update cascade,
foreign key (course_id) references course(course_id) on delete cascade on update cascade
);

INSERT INTO department VALUES
(1, 'Computer Science'),
(2, 'Artificial Intelligence'),
(3, 'Electronics'),
(4, 'Mechanical Engineering'),
(5, 'Mathematics');

INSERT INTO student VALUES
(101,'Sarvani','9876543210','sarvani@campushub.edu',9.32,1,5),
(102,'Sriram','9876543211','sriram@campushub.edu',8.75,1,5),
(103,'Ananya','9876543212','ananya@campushub.edu',9.10,2,5),
(104,'Rahul','9876543213','rahul@campushub.edu',8.20,3,3),
(105,'Priya','9876543214','priya@campushub.edu',9.60,1,7),
(106,'Arjun','9876543215','arjun@campushub.edu',7.90,4,5),
(107,'Neha','9876543216','neha@campushub.edu',8.95,2,3),
(108,'Vivek','9876543217','vivek@campushub.edu',9.45,5,1),
(109,'Sneha','9876543218','sneha@campushub.edu',8.80,1,1),
(110,'Karthik','9876543219','karthik@campushub.edu',7.60,3,7),
(111,'Ishaan','9876543220','ishaan@campushub.edu',9.55,2,5),
(112,'Meera','9876543221','meera@campushub.edu',8.90,5,3);

INSERT INTO faculty VALUES
(201,'Dr. Alan Turing','alan@campushub.edu','9000000001',1),
(202,'Dr. Grace Hopper','grace@campushub.edu','9000000002',1),
(203,'Dr. Andrew Ng','andrew@campushub.edu','9000000003',2),
(204,'Dr. Dennis Ritchie','dennis@campushub.edu','9000000004',1),
(205,'Dr. Nikola Tesla','tesla@campushub.edu','9000000005',3),
(206,'Dr. Ada Lovelace','ada@campushub.edu','9000000006',5);

INSERT INTO course VALUES
(301,'DBMS',4,1),
(302,'Operating Systems',4,1),
(303,'Computer Networks',4,1),
(304,'Machine Learning',4,2),
(305,'Digital Electronics',3,3),
(306,'Calculus',4,5),
(307,'Data Structures',4,1),
(308,'Linear Algebra',3,5);

INSERT INTO faculty_enrollment VALUES
(201,301),
(201,302),

(202,303),
(202,307),

(203,304),

(204,301),
(204,307),

(205,305),

(206,306),
(206,308);

INSERT INTO student_enrollment VALUES

(101,301,5,'A'),
(101,302,5,'A'),
(101,303,5,'B'),
(101,304,5,'A'),

(102,301,5,'B'),
(102,303,5,'A'),
(102,307,5,'A'),

(103,304,5,'A'),
(103,301,5,'A'),
(103,306,5,'B'),

(104,305,3,'A'),
(104,306,3,'B'),

(105,301,7,'A'),
(105,302,7,'A'),
(105,304,7,'S'),

(106,305,5,'B'),
(106,306,5,'C'),

(107,304,3,'A'),
(107,306,3,'A'),

(108,306,1,'S'),
(108,308,1,'A'),

(109,307,1,'B'),
(109,306,1,'A'),

(110,305,7,'A'),

(111,304,5,'S'),
(111,301,5,'A'),

(112,306,3,'A'),
(112,308,3,'A');

INSERT INTO student_enrollment VALUES
(101,301,3,'F');