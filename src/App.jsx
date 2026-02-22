import './App.css';
import Phonebook from './Phonebook';
// import importedContacts from '../contacts.json';

// const sortedContacts = importedContacts.contacts.sort((a, b) =>
//   a.lastName.localeCompare(b.lastName)
// );

function App() {
  // const [contacts] = useState(sortedContacts);
  return (
    <>
      <main>
        <h1>CTD Phone Book</h1>
        <Phonebook /*contacts={contacts}*/ />
      </main>
    </>
  );
}

export default App;
