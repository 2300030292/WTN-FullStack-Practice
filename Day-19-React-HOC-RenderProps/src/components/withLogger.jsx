import { useEffect } from "react";

export default function withLogger(WrappedComponent, label) {
  return function LoggedComponent(props) {
    const tag = label || WrappedComponent.displayName || WrappedComponent.name || "Component";

    useEffect(() => {
      console.log(`[withLogger] Mounted ${tag}`);
      return () => console.log(`[withLogger] Unmounted ${tag}`);
    }, [tag]);

    console.log(`[withLogger] Rendering ${tag}`);
    return <WrappedComponent {...props} />;
  };
}
