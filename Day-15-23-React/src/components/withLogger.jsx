import { useEffect } from "react";

export default function withLogger(WrappedComponent, name) {
  return function EnhancedComponent(props) {
    useEffect(() => {
      console.log(`[HOC Logger] Mounted: ${name}`);
      return () => console.log(`[HOC Logger] Unmounted: ${name}`);
    }, []);
    return <WrappedComponent {...props} />;
  };
}
