import React from 'react';

const Link = ({route}) => {
    return (
        <li className='px-4 lg:mr-10 hover:bg-amber-400 hover:text-black'>{route.name}</li>
    );
};

export default Link;