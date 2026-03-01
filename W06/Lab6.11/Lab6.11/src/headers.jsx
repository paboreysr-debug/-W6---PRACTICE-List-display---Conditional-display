function Header({ batchName }) {
  return (
    <header id="header">
      {/* Reference the file directly from the public folder */}
      <img src="/pn-logo.png" alt="PN Logo" />
      <h1>Students results for {batchName}</h1>
    </header>
  );
}

export default Header;