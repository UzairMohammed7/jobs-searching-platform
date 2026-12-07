import React, {Component} from 'react';
import {Routes, Route, Navigate} from 'react-router-dom';
import Home from './components/Home';
import NotFound from './components/NotFound';
import AllJobs from './components/AllJobs';
import JobItemDetails from './components/JobItemDetails';
import {createDemoSession} from './demoSession';
import './App.css';

class App extends Component {
  state = {sessionStatus: 'loading'};

  componentDidMount() {
    this.startDemoSession();
  }

  startDemoSession = async () => {
    this.setState({sessionStatus: 'loading'});
    try {
      await createDemoSession();
      this.setState({sessionStatus: 'ready'});
    } catch {
      this.setState({sessionStatus: 'error'});
    }
  };

  render() {
    const {sessionStatus} = this.state;

    if (sessionStatus !== 'ready') {
      return (
        <main
          style={{
            minHeight: '100vh',
            display: 'grid',
            placeItems: 'center',
            padding: '24px',
            background: '#f7f8fa',
            color: '#1f2937',
            fontFamily: 'Arial, sans-serif',
            textAlign: 'center',
          }}
        >
          <div role={sessionStatus === 'error' ? 'alert' : 'status'}>
            <p>{sessionStatus === 'loading' ? 'Preparing the public demo…' : 'The demo data service is temporarily unavailable.'}</p>
            {sessionStatus === 'error' && (
              <button type="button" onClick={this.startDemoSession}>Retry demo</button>
            )}
          </div>
        </main>
      );
    }

    return (
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/jobs" element={<AllJobs />} />
        <Route path="/jobs/:id" element={<JobItemDetails />} />
        <Route path="/not-found" element={<NotFound />} />
        <Route path="*" element={<Navigate to="/not-found" replace />} />
      </Routes>
    );
  }
}

export default App;
