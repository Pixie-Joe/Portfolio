import { Container, Row, Col, Tab, Nav } from "react-bootstrap";
import { ProjectCard } from "../Components/ProjectCards";
import projImg1 from "../Assets/img/Car-hub.png";
import projImg2 from "../Assets/img/Next-gen-web.png";
import projImg3 from "../Assets/img/Beautiful-beaches.png";
import projImg4 from "../Assets/img/Car-breezy.png";
import colorSharp2 from "../Assets/img/color-sharp2.png";
import 'animate.css';
import TrackVisibility from 'react-on-screen';

export const Projects = () => {

  const projects = [
    {
      title: "Car Hub",
      description: "My first website dev",
      imgUrl: projImg1,
      url: "https://car-hub-pjoe.vercel.app/",
    },
    {
      title: "Next step navigator",
      description: "A Demo website used to make career choices",
      imgUrl: projImg2,
      url: "https://next-step-navigator-sigma.vercel.app/",
    },
    {
      title: "Beautiful Beaches",
      description: "A Beach website I built in other to test my skills",
      imgUrl: projImg3,
      url: "https://beautiful-beaches.vercel.app/",
    },
    {
      title: "Car Breezy",
      description: "A website I used to strengthen my hands in my web dev",
      imgUrl: projImg4,
      url: "https://car-breezy.vercel.app/",
    },
  ];

  return (
    <section className="project" id="projects">
      <Container>
        <Row>
          <Col size={12}>
            <TrackVisibility>
              {({ isVisible }) =>
              <div className={isVisible ? "animate__animated animate__fadeIn": ""}>
                <h2>Projects</h2>
                <p>This is a collection of my projects.</p>
                <Tab.Container id="projects-tabs" defaultActiveKey="first">
                  <Nav variant="pills" className="nav-pills mb-5 justify-content-center align-items-center" id="pills-tab">
                    <Nav.Item>
                      <Nav.Link eventKey="first">Tab 1</Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                      <Nav.Link eventKey="second">Tab 2</Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                      <Nav.Link eventKey="third">Tab 3</Nav.Link>
                    </Nav.Item>
                  </Nav>
                  <Tab.Content id="slideInUp" className={isVisible ? "animate__animated animate__slideInUp" : ""}>
                    <Tab.Pane eventKey="first">
                      <Row>
                        {
                          projects.map((project, index) => {
                            return (
                              <ProjectCard
                                key={index}
                                {...project}
                                />
                            )
                          })
                        }
                      </Row>
                    </Tab.Pane>
                    <Tab.Pane eventKey="second">
                      <p>More Projects Coming Soon!</p>
                    </Tab.Pane>
                    <Tab.Pane eventKey="third">
                      <p>More Projects Coming Soon!</p>
                    </Tab.Pane>
                  </Tab.Content>
                </Tab.Container>
              </div>}
            </TrackVisibility>
          </Col>
        </Row>
      </Container>
      <img className="background-image-right" src={colorSharp2}></img>
    </section>
  )
}