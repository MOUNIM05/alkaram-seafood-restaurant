const metrics = [
  { value: '250+', label: 'Workout Sessions' },
  { value: '98%', label: 'Consistency Rate' },
  { value: '30k', label: 'Active Members' },
];

const planCards = [
  {
    title: 'Smart Routine Builder',
    description: 'Create weekly splits and daily sessions with progressions built for beginners.',
  },
  {
    title: 'Gym + Home Options',
    description: 'Choose from HIIT, strength, or mobility training with minimal or full equipment.',
    accent: true,
  },
  {
    title: 'Form Guidance',
    description: 'Short video cues and tips keep every rep safe and efficient.',
  },
];

const nutritionRows = [
  { macro: 'Protein', value: '135g', status: 'On Track', tone: 'green' },
  { macro: 'Carbs', value: '180g', status: 'Balance', tone: 'red' },
  { macro: 'Fats', value: '60g', status: 'Stable', tone: 'green' },
];

const progressStats = [
  { title: 'Weight Trend', value: '-4.2 kg', note: 'Last 6 weeks' },
  { title: 'Muscle Gain', value: '+2.8%', note: 'Lean mass' },
  { title: 'Performance', value: '+18%', note: 'Strength PRs' },
];

const motivationCards = [
  { title: '12 Day Streak', description: "You're stronger every day." },
  { title: 'Community Challenge', description: 'Complete 4 workouts this week.' },
];

const App = () => {
  return (
    <div className="page">
      <header className="hero">
        <nav className="nav">
          <div className="logo">Fitzone</div>
          <div className="nav-links">
            <a href="#plans">Plans</a>
            <a href="#nutrition">Nutrition</a>
            <a href="#progress">Progress</a>
            <a href="#motivation">Motivation</a>
          </div>
          <button className="btn btn-outline" type="button">
            Join Now
          </button>
        </nav>

        <div className="hero-content">
          <div className="hero-text">
            <p className="eyebrow">Digital Fitness Platform</p>
            <h1>Train smart. Eat right. Stay consistent.</h1>
            <p className="lead">
              Fitzone delivers personalized workout programs, nutrition tracking, and progress analytics
              for beginners and young adults who want to lose fat, build muscle, and feel unstoppable.
            </p>
            <div className="hero-actions">
              <button className="btn btn-primary" type="button">
                Start Your Journey
              </button>
              <button className="btn btn-secondary" type="button">
                View Plans
              </button>
            </div>
            <div className="hero-metrics">
              {metrics.map((metric) => (
                <div key={metric.label}>
                  <h3>{metric.value}</h3>
                  <span>{metric.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="hero-card">
            <div className="card-head">
              <span>Today</span>
              <strong>Strength Focus</strong>
            </div>
            <div className="card-body">
              <div className="stat">
                <span>Workout Plan</span>
                <strong>Upper Body Power</strong>
              </div>
              <div className="progress">
                <div className="progress-bar" style={{ width: '72%' }}></div>
              </div>
              <div className="stat-row">
                <div>
                  <small>Calories</small>
                  <strong>540 kcal</strong>
                </div>
                <div>
                  <small>Duration</small>
                  <strong>45 min</strong>
                </div>
                <div>
                  <small>Load</small>
                  <strong>High</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="section features" id="plans">
        <div className="section-title">
          <p className="eyebrow">Personalized Workout Plans</p>
          <h2>Programs that grow with you.</h2>
          <p>
            Fitzone builds training schedules based on your goals, fitness level, and available equipment.
            Switch between home workouts, gym strength blocks, or hybrid routines anytime.
          </p>
        </div>
        <div className="feature-grid">
          {planCards.map((card) => (
            <div
              key={card.title}
              className={`feature-card${card.accent ? ' accent' : ''}`}
            >
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section split" id="nutrition">
        <div className="split-text">
          <p className="eyebrow">Nutrition &amp; Calorie Tracking</p>
          <h2>Fuel your results with clarity.</h2>
          <p>
            Track meals, macros, and hydration in one place. Fitzone adapts nutrition targets based on your
            training intensity and body goals.
          </p>
          <ul className="checklist">
            <li>Daily calorie targets that auto-adjust</li>
            <li>Macro breakdowns for muscle gain or fat loss</li>
            <li>Simple logging with portion guidance</li>
          </ul>
          <button className="btn btn-primary" type="button">
            Track Nutrition
          </button>
        </div>
        <div className="nutrition-card">
          {nutritionRows.map((row) => (
            <div className="nutrition-row" key={row.macro}>
              <span>{row.macro}</span>
              <strong>{row.value}</strong>
              <div className={`pill ${row.tone}`}>{row.status}</div>
            </div>
          ))}
          <div className="nutrition-summary">
            <p>Daily Intake</p>
            <h3>1,980 kcal</h3>
            <div className="progress">
              <div className="progress-bar" style={{ width: '64%' }}></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section progress-section" id="progress">
        <div className="section-title">
          <p className="eyebrow">Progress Tracking</p>
          <h2>See results that keep you motivated.</h2>
          <p>
            Log weight, measurements, and performance PRs. Fitzone visualizes your journey so you can stay
            focused and consistent.
          </p>
        </div>
        <div className="progress-grid">
          {progressStats.map((stat) => (
            <div className="progress-card" key={stat.title}>
              <h3>{stat.title}</h3>
              <p className="value">{stat.value}</p>
              <p className="muted">{stat.note}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section motivation" id="motivation">
        <div className="motivation-card">
          <div>
            <p className="eyebrow">Motivation &amp; Consistency</p>
            <h2>Discipline powered by community.</h2>
            <p>
              Fitzone keeps you on track with streaks, reminders, and community challenges that bring
              accountability to every session.
            </p>
          </div>
          <div className="streaks">
            {motivationCards.map((card) => (
              <div className="streak" key={card.title}>
                <h4>{card.title}</h4>
                <p>{card.description}</p>
              </div>
            ))}
            <button className="btn btn-secondary" type="button">
              Join Challenge
            </button>
          </div>
        </div>
      </section>

      <section className="cta">
        <div>
          <h2>Ready to transform your fitness?</h2>
          <p>Start with a personalized plan, nutrition guidance, and progress tracking in minutes.</p>
        </div>
        <button className="btn btn-primary" type="button">
          Get Started
        </button>
      </section>

      <footer className="footer">
        <p>© 2025 Fitzone. Built for stronger, healthier lives.</p>
      </footer>
    </div>
  );
};

export default App;
