import { BiSolidHome, BiSolidUser } from "react-icons/bi";
import { BsBriefcaseFill } from "react-icons/bs";
import { HiMiniUserGroup } from "react-icons/hi2";
import { GiCog } from "react-icons/gi";
import { IconType } from "react-icons";

export interface MenuItem {
  id: string;
  name: string;
  icon: IconType;
  offset: number;
}

export const menuItems: MenuItem[] = [
  { id: "home", name: "Home", icon: BiSolidHome, offset: -200 },
  { id: "about", name: "About", icon: BiSolidUser, offset: 0 },
  { id: "skills", name: "Skills", icon: GiCog, offset: 0 },
  { id: "projects", name: "Project", icon: BsBriefcaseFill, offset: 0 },
  { id: "feedback", name: "Feedback", icon: HiMiniUserGroup, offset: 0 },
];
