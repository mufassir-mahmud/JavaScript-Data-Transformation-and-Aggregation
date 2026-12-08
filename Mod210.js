const surveyResponses = [
  "A",
  "C",
  "B",
  "A",
  "B",
  "B",
  "C",
  "A",
  "B",
  "D",
  "A",
  "C",
  "B",
  "A",
];

const count = surveyResponses.reduce((table,response)=>{
    table[response]= (table[response] || 0) + 1;
    return table
},{})
console.log(count)

