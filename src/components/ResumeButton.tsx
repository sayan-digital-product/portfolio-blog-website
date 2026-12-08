import { Download } from "lucide-react";
import { profile } from "../content/profile";

export default function ResumeButton({
  label = "Download resume",
  className = "pill pill-solid",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <a href={profile.resume} download className={className}>
      <Download size={18} aria-hidden />
      {label}
    </a>
  );
}
