import { useState } from "react";
import Container from "../layout/Container";
import ResumeUpload from "../components/ResumeUpload";
import AnalysisSection from "../components/AnalysisSection";
import SkillGapSection from "../components/SkillGapSection";
import JobRecommendations from "../components/JobRecommendations";
import CourseRecommendations from "../components/CourseRecommendations";
import CareerPrediction from "../components/CareerPrediction";

function UserDashboard() {
  const [resumeId, setResumeId] = useState(null);
  const [skillGapId, setSkillGapId] = useState(null);

  return (
    <Container>
      {!resumeId && (
        <ResumeUpload onResumeCreated={setResumeId} />
      )}

      {resumeId && (
        <>
          <AnalysisSection resumeId={resumeId} />
          <SkillGapSection
            resumeId={resumeId}
            onSkillGapCreated={setSkillGapId}
          />
          <CourseRecommendations skillGapId={skillGapId} />

          <CareerPrediction resumeId={resumeId} />
          <JobRecommendations resumeId={resumeId} />
        </>
      )}
    </Container>
  );
}

export default UserDashboard;