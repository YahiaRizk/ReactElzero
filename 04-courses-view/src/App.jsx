import { useState } from "react";
import "./App.css";
import CourseCard from "./components/CourseCard";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import courses from "./data/courses";
import Stats from "./components/CoursesStats";
import Counter from "./components/Counter";
import NamePreview from "./components/NamePreview";
import CoursesFilter from "./components/CoursesFilter";

function App() {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [isSpecialFilter, setIsSpecialFilter] = useState(false);

  const filteredCourses = courses.filter((course) => {
    if (!course.title.toLowerCase().includes(search.toLowerCase()))
      return false;

    if (typeFilter === "free" && course.price !== 0) return false;

    if (typeFilter === "paid" && course.price === 0) return false;

    if (isSpecialFilter && !course.isSpecial) return false;

    return true;
  });

  // const filteredCourses = courses.filter((course) =>
  //   course.title.toLowerCase().includes(search.toLowerCase()),
  // );

  // const typeFilterdCourses = filteredCourses.filter((course) => {
  //   if (typeFilter === "free") {
  //     return course.price === 0; // True || False And Function End
  //   }

  //   if (typeFilter === "paid") {
  //     return course.price > 0; // True || False And Function End
  //   }

  //   return true;
  // });

  // // const isSpecialFilteredCourses = typeFilterdCourses.filter((course) => {
  // //   if (isSpecialFilter) {
  // //     return course.isSpecial;
  // //   }
  // //   return true;
  // // });
  // const isSpecialFilteredCourses = isSpecialFilter
  //   ? typeFilterdCourses.filter((course) => {
  //       return course.isSpecial;
  //     })
  //   : typeFilterdCourses;

  return (
    <>
      <Header />
      <main>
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
      </main>
      <Footer />
    </>
  );
}

export default App;
