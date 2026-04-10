import { useState } from 'react';
import css from './App.module.css';
import CafeInfo from '../CafeInfo/CafeInfo';
// import Votes from '../types/votes.ts';

export type VoteType = 'good' | 'neutral' | 'bad';

export interface Votes {
    good: number;
    neutral: number;
    bad: number;
}

function App() {
  const [votes, setVotes] = useState<Votes[]>([]);

  // оновлення стану голосів
  const handleVote = (type) => {
    setVotes(votes + 1)
  };

  // скидання стану
  const resetVotes = () => {
    setVotes([]);
  };
  


  return (
    <div className={css.app}>
      <CafeInfo />
    </div>
  )
}

export default App
