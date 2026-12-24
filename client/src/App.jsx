import ThemeToggle from "./components/ThemeToggle/ThemeToggle";

const App = () => {

  return (

    <main className="theme-preview">

      <div className="container">

        <header className="preview-header">

          <h2 className="gradient-text">
            DV.
          </h2>

          <ThemeToggle />

        </header>


        <section className="preview-content">

          <p className="preview-label">
            HELLO, I'M
          </p>

          <h1>
            Dinkal Varma.
          </h1>

          <h2 className="gradient-text">

            MERN Stack Developer

          </h2>

          <p className="preview-description">

            I build modern, responsive and
            user-friendly web applications.

          </p>


          <div className="preview-card glass-card">

            <h3>My Tech Stack</h3>

            <p>
              MongoDB · Express.js · React.js · Node.js
            </p>

          </div>

        </section>

      </div>

    </main>

  );

};

export default App;