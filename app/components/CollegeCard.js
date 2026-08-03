export default function CollegeCard({ college }) {
  return (
    <li className="list-group-item">
      <h5 className="card-title text-primary">{college.name}</h5>
      <p>Course: {college.course}</p>
      <p>State: {college.state}</p>
      <p>Closing Rank: {college.closingRank}</p>
      <p>Annual Fee: {college.annualFee.toLocaleString("en-IN")}</p>
    </li>
  );
}
