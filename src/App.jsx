import Navbar from './components/navbar';
import BodyHead from './components/body-head';
import BodyCategory from './components/body-category';
import BodyTopSelling from './components/body-top-selling';
import BodyEvents from './components/body-events';
import BodyAdv from './components/body-adv';
import BodyContent from './components/body-contect';
import Footer from './components/footer';
function App() {

  return (
    <>
    <Navbar />
    <BodyHead />
    <BodyCategory />
    <BodyTopSelling />
    <BodyEvents />
    <BodyAdv />
    <BodyContent />
    <Footer />
    </>
  );
}

export default App;
