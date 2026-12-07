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

const count = surveyResponses.reduce((item , quantity)=>{
    if(item[quantity]){
        item[quantity] = item[quantity] + 1;
    }
    else{
        item[quantity] = 1
    }

    return item
},{})
console.log(count)