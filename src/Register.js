import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import Character from "./Character"; // Make sure this component handles props: eye, blink, hidden, emotion, tall, color

export default function Register() {
  const boxRef = useRef(null);

  /* FORM STATE */
  const [name, setName] = useState("");
  const [dob, setDob] = useState("");
  const [gender, setGender] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState({});

  /* CHARACTER STATE */
  const [emotion, setEmotion] = useState("idle");
  const [eye, setEye] = useState({ x: 0, y: 0 });
  const [targetEye, setTargetEye] = useState({ x: 0, y: 0 });
  const [blink, setBlink] = useState(false);
  const [hideEyes, setHideEyes] = useState(false);

  /* VALIDATION */
  function validate() {
    let e = {};
    if (!name) e.name = true;
    if (!dob) e.dob = true;
    if (!gender) e.gender = true;
    if (!email || !email.includes("@")) e.email = true;

    setErrors(e);
    setEmotion(Object.keys(e).length ? "worried" : "happy");
  }

  /* EYE FOLLOW (SMOOTH) */
  useEffect(() => {
    const id = setInterval(() => {
      setEye(p => ({
        x: p.x + (targetEye.x - p.x) * 0.6,
        y: p.y + (targetEye.y - p.y) * 0.6,
      }));
    }, 16);
    return () => clearInterval(id);
  }, [targetEye]);

  /* BLINK LOOP */
  useEffect(() => {
    const loop = () => {
      setBlink(true);
      setTimeout(() => setBlink(false), 120);
      setTimeout(loop, 2500 + Math.random() * 2000);
    };
    loop();
  }, []);

  /* MOUSE TRACK */
  const handleMouseMove = (e) => {
    if (!boxRef.current) return;
    const r = boxRef.current.getBoundingClientRect();
    const cx = r.left + r.width * 0.25;
    const cy = r.top + 150;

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
          <h2>Create account</h2>
          <p className="subtitle">It only takes a minute</p>

          {/* NAME + DOB */}
          <div className="row">
            <div className={`field ${errors.name ? "invalid" : ""}`}>
              <input
                value={name}
                onChange={e => {
                  setName(e.target.value);
                  setEmotion("happy");
                }}
              />
              <label>Name</label>
              <span className="error">Required</span>
            </div>

            <div className={`field ${errors.dob ? "invalid" : ""}`}>
              <input
                type="date"
                value={dob}
                onChange={e => {
                  setDob(e.target.value);
                  setEmotion("happy");
                }}
              />
              <label>Date of Birth</label>
              <span className="error">Required</span>
            </div>
          </div>

          <div className={`gender ${errors.gender ? "invalid" : ""}`}>
  <p className="gender-label">Gender</p>

  <div className="gender-options">
    {[
      { val: "male", icon: "♂", label: "Male" },
      { val: "female", icon: "♀", label: "Female" },
      { val: "other", icon: "⚧", label: "Other" },
    ].map(g => (
      <label key={g.val} className={`gender-radio ${gender === g.val ? "active" : ""}`}>
        <input
          type="radio"
          name="gender"
          value={g.val}
          checked={gender === g.val}
          onChange={e => {
            setGender(e.target.value);
            setEmotion("happy"); // Smile on selection
          }}
        />
        <span className="icon">{g.icon}</span>
        {g.label}
      </label>
    ))}
  </div>

  <span className="error">Select gender</span>
</div>


          {/* EMAIL */}
          <div className={`field ${errors.email ? "invalid" : ""}`}>
            <input
              type="email"
              placeholder="email@example.com"
              value={email}
              onChange={e => {
                setEmail(e.target.value);
                setEmotion("happy");
              }}
              onBlur={e => {
                if (!e.target.value.includes("@")) setEmotion("worried");
              }}
            />
            <label>Email</label>
            <span className="error">Enter valid email</span>
          </div>

          <button className="login" onClick={validate}>
            Create account
          </button>

          <p className="footer-text">
            Already have an account? <a href="/login">Sign in</a>
          </p>
        </div>
      </div>
    </div>
  );
}
