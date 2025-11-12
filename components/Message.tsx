
import React from 'react';

interface MessageProps {
  text: string;
  type: 'success' | 'error';
}

const Message: React.FC<MessageProps> = ({ text, type }) => {
  const baseClasses = "mb-4 p-3 rounded-lg text-center font-bold text-sm sm:text-base";
  const typeClasses = type === 'success' 
    ? 'bg-green-100 text-green-700' 
    : 'bg-red-100 text-red-700';

  return (
    <div className={`${baseClasses} ${typeClasses}`}>
      {text}
    </div>
  );
};

export default Message;
