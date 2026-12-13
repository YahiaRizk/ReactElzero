function CourseCard(props) {
  return (
    <div>
      <p>{props.name}</p>
      <p>{props.description}</p>
      <hr />
    </div>
  );
}

export default CourseCard;
