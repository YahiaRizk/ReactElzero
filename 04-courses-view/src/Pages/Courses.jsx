import { useState } from "react";
import CourseCard from "../components/CourseCard";
import courses from "../data/courses";
import Stats from "../components/CoursesStats";
import Counter from "../components/Counter";
import NamePreview from "../components/NamePreview";
import CoursesFilter from "../components/CoursesFilter";
import "./courses.css";

function Courses() {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [isSpecialFilter, setIsSpecialFilter] = useState(false);

  // useEffect(() => {
  //   document.title = search === "" ? "Courses" : `Searching For ${search}`;
  // }, [search]);

  const filteredCourses = courses.filter((course) => {
    if (!course.title.toLowerCase().includes(search.toLowerCase()))
      return false;

    if (typeFilter === "free" && course.price !== 0) return false;

    if (typeFilter === "paid" && course.price === 0) return false;

    if (isSpecialFilter && !course.isSpecial) return false;

    return true;
  });
  return (
    <>
      <Stats courses={filteredCourses} />

      <CoursesFilter
        search={search}
        setSearch={setSearch}
        typeFilter={typeFilter}
        setTypeFilter={setTypeFilter}
        isSpecialFilter={isSpecialFilter}
        setIsSpecialFilter={setIsSpecialFilter}
      />

      <div className="courses" id="courses">
        {filteredCourses.map((course) => {
          return <CourseCard key={course.id} {...course} />;
        })}
      </div>
      <Counter />
      <NamePreview />
    </>
  );
}

export default Courses;
