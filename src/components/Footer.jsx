function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="brand-mark">AS</span>
          <div>
            <strong>Agile Sprint Suite</strong>
            <p>Plan sprints, track progress and spot risk early.</p>
          </div>
        </div>
        <div className="footer-info">
          <p>Mini Project 1 | GLA University, Mathura</p>
          <p>Batch 5 | Section CC | 5th Semester</p>
        </div>
        <div className="footer-tech">
          <span>React</span>
          <span>Recharts</span>
          <span>Local Storage</span>
          <span>Vercel</span>
        </div>
      </div>
      <p className="footer-copy">{year} Agile Project and Sprint Analytics Suite. All rights reserved.</p>
    </footer>
  );
}

export default Footer;
