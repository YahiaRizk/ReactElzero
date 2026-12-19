import { Link } from "react-router";

function CourseNotFound() {
  return (
    <div className="course-details-empty">
      <h1>Course Not Found</h1>
      <p>The Course You Are Looking For Is Not Found</p>
      <Link to="/courses">Back To Courses</Link>
    </div>
  );
}

export default CourseNotFound;
