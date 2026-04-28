import 'bootstrap/dist/css/bootstrap.min.css';
import MyNav from "./components/MyNav/MyNav.jsx"
import MyFooter from "./components/MyFooter/MyFooter.jsx"
import MyMain from "./components/MyMain/MyMain.jsx"

const App = () => {
  return (
    <div>
      <MyNav />
      <MyMain />
      <MyFooter />
    </div>
  )
}

export default App