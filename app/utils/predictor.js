export function getEligibleColleges(colleges, { course, rank, state, fee }) {
  const numericRank = Number(rank);
  const numericFee = Number(fee);

  return colleges
    .filter((college) => {
      return (
        college.course === course &&
        college.closingRank >= numericRank &&
        college.annualFee <= numericFee &&
        (state === "Any" || college.state === state)
      );
    })
    .sort((a, b) => {
      if (a.closingRank !== b.closingRank) {
        return a.closingRank - b.closingRank;
      }
      return a.annualFee - b.annualFee;
    });
}
