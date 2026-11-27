import "./ProgressBar.css";

export default function ProgressBar({ value }) {
  return <div className="progress" style={{ width: `${value}%` }} />;
}
