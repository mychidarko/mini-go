import * as React from 'react';
import { Head } from '@inertiajs/react';
import Town from './town';

interface GameProps {
  auth?: any;
}

const Game: React.FC<GameProps> = ({ auth }) => {
  return (
    <>
      <Head title="Mini Go Game" />
      <div>
        <Town />
      </div>
    </>
  );
};

export default Game;
