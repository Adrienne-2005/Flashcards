export function storeToDeckStorage(courseCode, courseSub) {
    localStorage.setItem('CourseCode', courseCode);
    localStorage.setItem('CourseSubject', courseSub);
    
}