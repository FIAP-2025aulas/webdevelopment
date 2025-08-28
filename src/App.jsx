import '../src/index.css';
import DataFetcher from '../src/assets/components/DataFetcher';

function App() {

  return (
    <div className="App">
    <h1 className='text-4x1 font-extrabold text-center py-8 bg-blue-600 text-white shadow-lg'>
    Aula: requisição HTTP em react
    </h1>
    <DataFetcher />
    </div>
  )
}

export default App