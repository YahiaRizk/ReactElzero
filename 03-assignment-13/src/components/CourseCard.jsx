function CourseCard({ name, level = "beginner", price = 100 }) {
  return (
    <div>
      <p>Course Name: {name}</p>
      <p>Level: {level}</p>
      <p>Price: {price}</p>
      <hr />
    </div>
  );
}

export default CourseCard;
