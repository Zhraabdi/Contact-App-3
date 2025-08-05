import Header from "./components/Header";
import Contacts from "./components/Contacts";
import { ContactProvider } from "./Context/ContactContext";



function App() {

  return (
    <>
    <ContactProvider>
      <Header />
      <Contacts />
    </ContactProvider>
    </>
  )
}

export default App
