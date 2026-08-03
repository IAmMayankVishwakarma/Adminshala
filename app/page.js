"use client";
import { useState } from "react";
import colleges from "./data/colleges";
import CollegeForm from "./components/CollegeForm";
import CollegeCard from "./components/CollegeCard";
import { getEligibleColleges } from "./utils/predictor";

export default function Home() {
  const [course, setCourse] = useState("");
  const [rank, setRank] = useState("");
  const [state, setState] = useState("Any");
  const [fee, setFee] = useState("");
  const [results, setResults] = useState([]);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);

  const predictColleges = () => {
    if (!course) {
      setError("Please select a course");
      return;
    }

    if (!rank) {
      setError("Please enter your rank");
      return;
    }

    if (!fee) {
      setError("Please enter your annual fee");
      return;
    }

    if (Number(rank) < 1 || Number(rank) > 100000) {
      setError("Please enter a valid rank between 1 and 100000");
      return;
    }

    setError("");
    const eligibleColleges = getEligibleColleges(colleges, {
      course,
      rank,
      state,
      fee,
    });

    setSearched(true);
    setResults(eligibleColleges);
  };

  return (
    <>
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-8">
            <h1 className="text-center">Mini College predictor </h1>
            <p className="text-center text-muted mb-4">
              Find colleges based on your rank, course and budget.
            </p>
          </div>

          <CollegeForm
            course={course}
            rank={rank}
            state={state}
            fee={fee}
            error={error}
            disabled={!course || !rank || !fee}
            onCourseChange={(e) => setCourse(e.target.value)}
            onRankChange={(e) => setRank(e.target.value)}
            onStateChange={(e) => setState(e.target.value)}
            onFeeChange={(e) => setFee(e.target.value)}
            onSubmit={predictColleges}
          />

          {results.length > 0 && (
            <div className="card mb-3 shadow border-0">
              <h2>Eligible Colleges</h2>
              <ul className="list-group">
                {results.map((college) => (
                  <CollegeCard key={college.id} college={college} />
                ))}
              </ul>
            </div>
          )}

          {searched && results.length === 0 && !error && (
            <div className="mt-4">
              <h2>No eligible colleges found.</h2>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
