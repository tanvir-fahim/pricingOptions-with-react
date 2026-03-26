import React from 'react';
import { Line, LineChart, XAxis, YAxis } from 'recharts';

const resultData = [
  { "id": 1, "name": "Rahim", "physics": 85, "chemistry": 78, "math": 90 },
  { "id": 2, "name": "Karim", "physics": 70, "chemistry": 75, "math": 80 },
  { "id": 3, "name": "Ayesha", "physics": 92, "chemistry": 88, "math": 95 },
  { "id": 4, "name": "Nusrat", "physics": 88, "chemistry": 82, "math": 86 },
  { "id": 5, "name": "Tanvir", "physics": 76, "chemistry": 74, "math": 79 },
  { "id": 6, "name": "Sadia", "physics": 81, "chemistry": 85, "math": 83 },
  { "id": 7, "name": "Imran", "physics": 65, "chemistry": 69, "math": 72 },
  { "id": 8, "name": "Farhan", "physics": 95, "chemistry": 91, "math": 97 },
  { "id": 9, "name": "Mitu", "physics": 78, "chemistry": 80, "math": 77 },
  { "id": 10, "name": "Jannat", "physics": 84, "chemistry": 79, "math": 88 }
]

const ReasultsChart = () => {
    return (
        <div className='flex justify-center'>
            <LineChart width={800} height={500} data={resultData}>
                <XAxis dataKey={'name'}></XAxis>
                <YAxis></YAxis>
                <Line dataKey="math" stroke='white'></Line>
                <Line dataKey={'chemistry'} stroke='yellow'></Line>
            </LineChart>
        </div>
    );
};

export default ReasultsChart;