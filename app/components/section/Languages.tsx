const languagesData = [
  {
    language: "Indonesian",
    ability: "Active",
    languageSkills: ["reading", "writing", "speaking", "listening"],
  },
  {
    language: "English",
    ability: "Passive",
    languageSkills: ["speaking", "listening"],
  },
];

export default function Languages() {
  return (
    <div className="flex flex-col py-5">
      <h3 className="text-2xl font-bold uppercase tracking-tight mb-6">
        Languages
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {languagesData.map((languageItem, index) => (
          <div
            key={index}
            className="bg-secondary/50 backdrop-blur-sm rounded-md border border-red overflow-hidden p-4"
          >
            <div className="flex justify-between mb-4">
              <span className="font-semibold text-sm">
                {languageItem.language}
              </span>
              <span className="text-xs font-semibold">
                {languageItem.ability}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {languageItem.languageSkills.map((skillItem, index) => (
                <span
                  key={index}
                  className="px-3 py-1 border border-red bg-white text-red text-xs rounded-md"
                >
                  {skillItem}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
