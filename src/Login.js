import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import Character from "./Character";

export default function Login() {
  const boxRef = useRef(null);

  const [eye, setEye] = useState({ x: 0, y: 0 });
  const [targetEye, setTargetEye] = useState({ x: 0, y: 0 });
  const [blink, setBlink] = useState(false);
  const [hideEyes, setHideEyes] = useState(false);
  const [emotion, setEmotion] = useState("neutral");

  /* FAST eye sync */
  useEffect(() => {
    const id = setInterval(() => {
      setEye(p => ({
        x: p.x + (targetEye.x - p.x) * 0.6,
        y: p.y + (targetEye.y - p.y) * 0.6,
      }));
    }, 16);
    return () => clearInterval(id);
  }, [targetEye]);

  /* Blink */
  useEffect(() => {
    const loop = () => {
      setBlink(true);
      setTimeout(() => setBlink(false), 120);
      setTimeout(loop, 2500 + Math.random() * 2000);
    };
    loop();
  }, []);

  const handleMouseMove = (e) => {
    const r = boxRef.current.getBoundingClientRect();
    const cx = r.left + r.width * 0.25;
    const cy = r.top + 150; // 👈 aligns with Welcome back

    const a = Math.atan2(e.clientY - cy, e.clientX - cx);
    setTargetEye({ x: Math.cos(a) * 5, y: Math.sin(a) * 5 });
  };

  return (
    <div className="app" onMouseMove={handleMouseMove}>
      <div className="login-box" ref={boxRef}>
        
        {/* LEFT */}
        <div className="left">
          <motion.div
            className="characters top-align"
            animate={{ y: hideEyes ? 40 : 0 }}
          >
            <Character color="orange" eye={eye} blink={blink} hidden={hideEyes} emotion={emotion} />
            <Character color="purple" tall eye={eye} blink={blink} hidden={hideEyes} emotion={emotion} />
            <Character color="yellow" eye={eye} blink={blink} hidden={hideEyes} emotion={emotion} />
          </motion.div>
        </div>

        {/* RIGHT */}
        <div className="right">
          <h2>Welcome back!</h2>
          <p>Please enter your details</p>

          <input type="email" placeholder="Email"
            onFocus={() => setEmotion("happy")}
            onBlur={(e) => !e.target.value.includes("@") && setEmotion("worried")}
          />

          <input type="password" placeholder="Password"
            onFocus={() => setHideEyes(true)}
            onBlur={() => setHideEyes(false)}
          />

          <button className="login">Log in</button>
          <a href="/register" className="link">Create account</a>
        </div>

      </div>
    </div>
  );
}
