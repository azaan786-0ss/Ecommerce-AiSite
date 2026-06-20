import { RootLayout } from './app/layouts/RootLayout';
import { Hero } from './features/home/components/Hero';
import { CategoryEdit } from './features/home/components/CategoryEdit';

function App() {
  return (
    <RootLayout>
      {/* Home Page Content Architecture */}
      <Hero />
      
      <CategoryEdit />
      
      {/* Additional feature sections will follow here */}
    </RootLayout>
  );
}

export default App;
