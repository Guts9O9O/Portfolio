import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import chatify from "../../Assets/Projects/chatify.png";
import bitsOfCode from "../../Assets/Projects/blog.png";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={chatify}
              isBlog={false}
              title="Flixxit- OTT Platform"
              description="Flixxit is a web application with the likeness and basic feature set of OTT platforms such as Netflix, Prime Video and AppleTV+. While the actual products are built up of a complex web of microservices and infrastructure, the objective here is to build core user functionality."
              ghLink="https://github.com/Guts9O9O/flixxit"
              demoLink="#"
            />
          </Col>

          // <Col md={4} className="project-card">
          //   <ProjectCard
          //     imgPath={bitsOfCode}
          //     isBlog={false}
          //     title="Bits-0f-C0de"
          //     description="My personal blog page build with Next.js and Tailwind Css which takes the content from makdown files and renders it using Next.js. Supports dark mode and easy to write blogs using markdown."
          //     ghLink="https://github.com/soumyajit4419/Bits-0f-C0de"
          //     demoLink="https://blogs.soumya-jit.tech/"
          //   />
          // </Col>

          
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
