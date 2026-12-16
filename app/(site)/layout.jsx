import "./../globals.css";

export const metadata = {
  title: "Himangi Sharma - Product Management Portfolio",
};

export default function SiteLayout({ children }) {
  return (
    <>
      <nav>
        <div className="wrap nav-inner">
          <a className="brand" href="/">
            <span className="brand-mark">HS</span> Himangi Sharma
          </a>
          <div className="nav-links">
            <a href="/#work">Case studies</a>
            <a href="/#skills">Skills</a>
            <a href="/#ai">AI workflow</a>
            <a href="/#about">About</a>
            <a href="/#contact">Contact</a>
          </div>
        </div>
      </nav>
      {children}
      <footer id="contact">
        <div className="wrap">
          <div>
            <strong>Himangi Sharma</strong> · Product Management portfolio
            <br />
            Open to PM / Associate PM / Product Analyst roles.
          </div>
          <div>
            <a href="https://www.linkedin.com/in/himangi-sharma-75464022b" target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
