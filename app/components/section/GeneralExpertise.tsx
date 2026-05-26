type Item = {
  title: string;
  description: string;
};

export default function GeneralExpertise({
  generalSkills,
  expertiseSkills,
}: {
  generalSkills: Item[];
  expertiseSkills: Item[];
}) {
  return (
    <div className="row-span-2 border border-red rounded-2xl p-6 bg-secondary/50 backdrop-blur-sm">
      <div className="overflow-y-auto max-h-[220px] grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* GENERAL */}
        <div className="flex flex-col">
          <p className="skills-muted-text text-lg font-bold uppercase tracking-wide mb-2">
            General
          </p>
          <div className="flex flex-col gap-4">
            {generalSkills.map((item, index) => (
              <div key={index}>
                <p className="text-sm font-semibold leading-tight">
                  {item.title}
                </p>
                <p className="skills-muted-text text-[11px] leading-relaxed mt-1">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* EXPERTISE */}
        <div className="flex flex-col">
          <p className="skills-muted-text text-lg font-bold uppercase tracking-wide mb-2">
            Expertise
          </p>
          <div className="flex flex-col gap-4">
            {expertiseSkills.map((item, index) => (
              <div key={index}>
                <p className="text-sm font-semibold leading-tight">
                  {item.title}
                </p>
                <p className="skills-muted-text text-[11px] leading-relaxed mt-1">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
