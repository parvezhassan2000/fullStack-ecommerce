import "./Home.css";
import Button from "react-bootstrap/Button";

const Home = () => {
  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">
        <h1 className="hero-title">The Generics</h1>

        <Button variant="outline-info" className="album-btn">
          Get our Latest Album
        </Button>

        <div className="play-btn">
          ▶
        </div>
      </section>

      {/* TOURS SECTION */}
      <section className="tours">
        <h2>TOURS</h2>

        <div className="tour-row">
          <span>JUL 16</span>
          <span>DETROIT, MI</span>
          <span>DTE ENERGY MUSIC THEATRE</span>
          <Button size="sm">BUY TICKETS</Button>
        </div>

        <div className="tour-row">
          <span>JUL 19</span>
          <span>TORONTO, ON</span>
          <span>BUDWEISER STAGE</span>
          <Button size="sm">BUY TICKETS</Button>
        </div>

        <div className="tour-row">
          <span>JUL 22</span>
          <span>BRISTOW, VA</span>
          <span>JIGGY LUBE LIVE</span>
          <Button size="sm">BUY TICKETS</Button>
        </div>

        <div className="tour-row">
          <span>JUL 29</span>
          <span>PHOENIX, AZ</span>
          <span>AK-CHIN PAVILION</span>
          <Button size="sm">BUY TICKETS</Button>
        </div>

        <div className="tour-row">
          <span>AUG 2</span>
          <span>LAS VEGAS, NV</span>
          <span>T-MOBILE ARENA</span>
          <Button size="sm">BUY TICKETS</Button>
        </div>

        <div className="tour-row">
          <span>AUG 7</span>
          <span>CONCORD, CA</span>
          <span>CONCORD PAVILION</span>
          <Button size="sm">BUY TICKETS</Button>
        </div>
      </section>
    </>
  );
};

export default Home;
