import { useState } from 'react';
import css from './App.module.css';
import CafeInfo from '../CafeInfo/CafeInfo';
import VoteOptions from '../VoteOptions/VoteOptions';
import VoteStats from '../VoteStats/VoteStats';
import Notification from '../Notification/Notification';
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
      <VoteOptions />
      <VoteStats />
      <Notification />
    </div>
  )
}

export default App
