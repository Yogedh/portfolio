import { FaGithub, FaLinkedin } from "react-icons/fa";

const Hero = () => {
  return (
    <section className="hero">

      <h1>Hi, I'm Yogesh Chaudhari 👋</h1>

      <h2>
        Associate Software Engineer | React Developer
      </h2>

      <p>
        Building modern, responsive, and user-friendly
        web applications with React.js and JavaScript.
      </p>

      <div className="socials">
        <a href="https://github.com/Yogedh">
          <FaGithub />
        </a>

        <a href="https://www.linkedin.com/in/yogesh-chaudhari-712548217/">
          <FaLinkedin />
        </a>
      </div>

    </section>
  );
};

export default Hero;