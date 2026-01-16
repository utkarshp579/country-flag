import { Globe } from "lucide-react";

const Loading = ({ message = "Loading quiz questions..." }) => {
  return (
    <div className="loading-container">
      <div className="loading-text">
        <Globe className="loading-icon" />
        <p className="loading-message">{message}</p>
      </div>
    </div>
  );
};

export default Loading;
