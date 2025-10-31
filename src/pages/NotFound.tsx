import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center paper-texture">
      <div className="text-center max-w-md mx-auto px-6">
        <h1 className="text-6xl font-bold mb-4 text-primary">404</h1>
        <p className="text-xl text-muted-foreground mb-6">Oops! This page seems to have gone missing.</p>
        <Button 
          variant="hero" 
          onClick={() => window.location.href = "/"}
          className="px-8 py-3"
        >
          Return Home
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
