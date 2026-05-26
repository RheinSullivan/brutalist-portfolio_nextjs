"use client";
import { useState } from "react";
import { IconType } from "react-icons";
import { RiArrowRightUpLine, RiCloseLine } from "react-icons/ri";

function ArrowBtn({ onClick }: { onClick: () => void }) {
  return (
    <button onClick={onClick} className="skills-arrow-btn">
      <RiArrowRightUpLine size={20} strokeWidth={1.5} />
    </button>
  );
}

type Skill = {
  icon: IconType;
  color: string;
  label: string;
};

export default function StackSkills({ skills }: { skills: Skill[] }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="rounded-2xl border border-red p-5 flex flex-col justify-between bg-secondary/50 backdrop-blur-sm">
        <div className="overflow-y-auto max-h-[170px] pr-1">
          <div className="grid grid-cols-4 gap-3">
            {skills.map(({ icon: Icon, color, label }) => (
              <div key={label} title={label} className="skills-icon-box">
                <Icon size={30} style={{ color }} />
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-end justify-between mt-4">
          <div>
            <p className="skills-muted-text text-xs">Most Use</p>
            <p className="text-2xl font-bold">Skills</p>
          </div>
          <ArrowBtn onClick={() => setOpen(true)} />
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-background p-6 rounded-2xl max-w-lg w-full relative">
            <button
              onClick={() => setOpen(false)}
              className="absolute top-3 right-3 text-white p-[2px] bg-red rounded-full hover:bg-red/80 transition-colors"
            >
              <RiCloseLine size={20} />
            </button>
            <div className="grid grid-cols-6 gap-4">
              {skills.map(({ icon: Icon, color, label }) => (
                <div key={label} className="skills-icon-box text-center">
                  <Icon size={30} style={{ color }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
