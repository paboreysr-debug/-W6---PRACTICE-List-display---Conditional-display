import { useState } from "react";
import "./App.css";
const SmartImage = ({ src, alt = "Image" }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  if (!src) {
    return (
      <div className="w-full h-40 bg-gray-200 flex items-center justify-center">
        No Image
      </div>
    );
  }
  return (
    <div className="w-full h-40 bg-gray-200 relative">
      {loading && !error && (
        <div className="absolute inset-0 flex items-center justify-center">
          Loading...
        </div>
      )}
      {error && (
        <div className="absolute inset-0 flex items-center justify-center">
          Failed to load
        </div>
      )}
      <img
        src={src}
        alt={alt}
        className="w-full h-40 object-cover"
        onLoad={() => setLoading(false)}
        onError={() => {
          setLoading(false);
          setError(true);
        }}
      />
    </div>
  );
};
export default SmartImage;