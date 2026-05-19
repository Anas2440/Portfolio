import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingWidget from './components/FloatingWidget';
import Home from './pages/Home';

function App() {
  return (
    <div className="dark min-h-screen bg-[#070b12]">
      <Navbar />
      <main>
        <Home />
      </main>
      <Footer />
      <FloatingWidget />
    </div>
  );
}

export default App;
