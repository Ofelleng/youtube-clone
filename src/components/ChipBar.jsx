import React from 'react';
import './ChipBar.css';

const ChipBar = ({ activeChip, onChipClick }) => {
  const chips = ['All', 'Music', 'JavaScript', 'Gaming', 'Live', 'Nature', 'Comedy', 'Trailers'];

  return (
    <div className="chip-bar">
      {chips.map(chip => (
        <span
          key={chip}
          className={`chip ${activeChip === chip ? 'active' : ''}`}
          onClick={() => onChipClick(chip)}
        >
          {chip}
        </span>
      ))}
    </div>
  );
};

export default ChipBar;
