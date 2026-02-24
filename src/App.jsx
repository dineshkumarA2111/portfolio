function App() {
  return (
    <div style={styles.container}>
      <h1>Welcome to My Portfolio</h1>
      <p>
        Thank you for visiting. My complete portfolio is currently under
        development.
      </p>

      <a href="#" style={styles.button}>
        View Full Portfolio
      </a>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Arial",
    textAlign: "center",
  },
  button: {
    marginTop: "20px",
    padding: "12px 24px",
    backgroundColor: "#111",
    color: "white",
    textDecoration: "none",
    borderRadius: "6px",
  },
};

export default App;
