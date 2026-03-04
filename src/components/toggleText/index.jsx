import styles from "./styles.module.css";
import { useRef, useState } from "react";

function ToggleText() {
  const textRef = useRef(null);
  const [isVisible, setIsVesible] = useState(true);
  const [duration, setDuration] = useState(true);

  const toggleVisibility = () => {
    const el = textRef.current;

    el.style.transition = `opacity ${duration}ms ease`;

    if (isVisible) {
      el.style.opacity = "0";
    } else {
      el.style.opacity = "1";
    }

    setIsVesible(!isVisible);
  };

  const handleDurationChange = (e) => {
    const value = Number(e.target.value);
    setDuration(value);
  };

  return <div></div>;
}
export default ToggleText;
