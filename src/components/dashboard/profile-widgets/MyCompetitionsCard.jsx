import { differenceInDays, isPast } from "date-fns";
import { Trophy, Clock, Fingerprint } from "lucide-react";
import Link from "next/link";

const ProjectItem = ({
  title,
  status,
  progress,
  color,
  daysLeft,
  endDate,
  teamId,
}) => {
  const statusText = isPast(new Date(endDate))
    ? "Completed"
    : `${daysLeft} Days Left`;

  const formattedTeamId = teamId
    ? `archi_${teamId.replace(/^(pay_|free_reg_)/, "")}`
    : "N/A";
  const submissionLink = "/dashboard/submissions";

  return (
    <Link href={submissionLink}>
      <div className="group h-full flex flex-col justify-between p-5 rounded-2xl bg-white shadow-md border border-gray-200 hover:shadow-xl hover:border-blue-500 transition-all duration-300 transform hover:-translate-y-1 cursor-pointer">
        <div>
          {/* Header */}
          <div className="flex items-start gap-4 mb-4">
            <div
              className="p-3 rounded-lg text-white shadow-inner"
              style={{ backgroundColor: color }}
            >
              <Trophy size={20} />
            </div>
            <div>
              <h4 className="font-bold text-gray-800 leading-tight">{title}</h4>
              <div
                className="mt-1 px-2.5 py-0.5 text-xs font-semibold rounded-full inline-block"
                style={{
                  backgroundColor: `${color}20`, // Use RGBA with alpha for background
                  color: color,
                }}
              >
                {status}
              </div>
            </div>
          </div>

          {/* Progress Bar & Status */}
          <div>
            <div className="flex justify-between items-center text-xs text-gray-500 mb-1">
              <span>Progress</span>
              <span className="font-semibold">{Math.round(progress)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="h-2 rounded-full transition-all duration-500"
                style={{ width: `${progress}%`, backgroundColor: color }}
              ></div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-5 pt-4 border-t border-gray-100 flex justify-between items-center text-sm">
          <div className="flex items-center gap-2 text-gray-500">
            <Fingerprint size={14} />
            <span className="font-mono text-xs">{formattedTeamId}</span>
          </div>
          <div
            className="flex items-center gap-2 font-medium"
            style={{ color: color }}
          >
            <Clock size={14} />
            <span>{statusText}</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

const MyCompetitionsCard = ({ competitions = [], userRegistration }) => {
  const competitionStatus = (comp) => {
    const now = new Date();
    const start = new Date(comp.startDate);
    const end = new Date(comp.endDate);
    if (isPast(end))
      return { status: "Completed", progress: 100, color: "#10B981" }; // Green
    if (now >= start && now < end) {
      const totalDuration = differenceInDays(end, start);
      const elapsed = differenceInDays(now, start);
      return {
        status: "In Progress",
        progress: totalDuration > 0 ? (elapsed / totalDuration) * 100 : 50,
        color: "#3B82F6", // Blue
      };
    }
    return { status: "Upcoming", progress: 0, color: "#F59E0B" }; // Amber
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-gray-900">My Competitions</h3>
      </div>
      {competitions.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {competitions.map((comp) => {
            const { status, progress, color } = competitionStatus(comp);
            const daysLeft = differenceInDays(
              new Date(comp.endDate),
              new Date()
            );
            return (
              <ProjectItem
                key={comp._id}
                title={comp.name}
                status={status}
                progress={progress}
                color={color}
                daysLeft={Math.max(0, daysLeft)}
                endDate={comp.endDate}
                teamId={
                  userRegistration ? userRegistration["Payment ID"] : null
                }
              />
            );
          })}
        </div>
      ) : (
        <div className="text-center py-8 text-gray-500">
          You have not registered for any competitions yet.
        </div>
      )}
    </div>
  );
};

export default MyCompetitionsCard;
