# SkillForge AI Security Specification

## 1. Data Invariants
- Users can only read/write their own profile.
- Students can only read published courses.
- Instructors can create courses but only edit their own.
- Enrollments are private to the student and the instructor of the course.
- Conversations are strictly between the student and the AI (and system).

## 2. The "Dirty Dozen" Payloads (Examples to Reject)
1. User trying to change their role to 'ADMIN'.
2. Student trying to create a course.
3. User reading someone else's Enrollment.
4. User updating someone else's AI Conversation.
5. Deleting a course by a non-owner instructor.
6. Creating a course with a spoofed `instructorId`.
7. Updating `createdAt` timestamp on any document.
8. Injecting 1MB strings into Course Title.
9. Enrolling without being signed in.
10. Marking another student's lessons as completed.
11. Reading private user data of another student.
12. Creating a conversation for a course the user isn't enrolled in.
