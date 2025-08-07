import Rating from './components/Rating';

const App = () => {
  const name = 'Nikunj';
  return (<div>
    <Rating heading="How do you feel about React?" color="black"
      feedbackMessages={['Hate It', 'Dislike It', 'Meh', 'Like It', 'Loved It']} />
  </div>);
};

export default App;