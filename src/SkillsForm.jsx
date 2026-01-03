import { useState } from "react";
import "./App.css";
function SkillsForm() {
  const [skills, setSkills] = useState([]);
  function handleSkills(event) {
    if (event.target.checked) {
      setSkills([...skills, event.target.value]);
    } else {
      setSkills(skills.filter((item) => item !== event.target.value));
    }
  }
  return (
    <div className="from-container">
      <div className="sub-container">
        <h2 className="title">Select Skills </h2>
        <div className="skills-container">
          <div className="skills">
            <input
              onChange={handleSkills}
              type="checkbox"
              id="html"
              value="HTML"
            />

            <label htmlFor="html">
              HTML
              <i className="fa-brands fa-html5"></i>
            </label>
          </div>
          <div className="skills">
            <input
              onChange={handleSkills}
              type="checkbox"
              id="css"
              value="CSS"
            />

            <label htmlFor="css">
              CSS
              <i className="fa-brands fa-css"></i>
            </label>
          </div>
          <div className="skills">
            <input
              onChange={handleSkills}
              type="checkbox"
              id="js"
              value="JavaScript"
            />

            <label htmlFor="js">
              JavaScript
              <i className="fa-brands fa-js"></i>
            </label>
          </div>
          <div className="skills">
            <input
              onChange={handleSkills}
              type="checkbox"
              id="react"
              value="React"
            />

            <label htmlFor="react">
              React
              <i className="fa-brands fa-react"></i>
            </label>
          </div>
          <div className="skills">
            <input
              onChange={handleSkills}
              type="checkbox"
              id="node"
              value="Node"
            />

            <label htmlFor="node">
              Node
              <i className="fa-brands fa-node-js"></i>
            </label>
          </div>
          <div className="skills">
            <input
              onChange={handleSkills}
              type="checkbox"
              id="github"
              value="Github"
            />

            <label htmlFor="github">
              Github
              <i className="fa-brands fa-github"></i>
            </label>
          </div>
          <div className="skills">
            <input
              onChange={handleSkills}
              type="checkbox"
              id="java"
              value="Java"
            />

            <label htmlFor="java">
              JAVA
              <i className="fa-brands fa-java"></i>
            </label>
          </div>
          <div className="skills">
            <input
              onChange={handleSkills}
              type="checkbox"
              id="python"
              value="Python"
            />

            <label htmlFor="python">
              Python
              <i className="fa-brands fa-python"></i>
            </label>
          </div>
          <div className="skills">
            <input
              onChange={handleSkills}
              type="checkbox"
              id="php"
              value="Php"
            />

            <label htmlFor="php">
              PHP
              <i className="fa-brands fa-php"></i>
            </label>
          </div>
        </div>
      </div>
      <div className="show-skills-container">
        <h2>Your skills</h2>
        <h4>{skills.join(", ").toLocaleString()}</h4>
      </div>
    </div>
  );
}
export default SkillsForm;
