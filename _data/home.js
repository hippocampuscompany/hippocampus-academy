const fetch = require("node-fetch");

module.exports = async function () {
  const homeRes = await fetch("https://axonlabs.ai/hlc-strapi/api/homepage?populate=*");
  const homeJson = await homeRes.json();

  // For single types, the data is directly under .data.attributes
  const homeData = homeJson.data || {};
  // Fetch questions
  const questionsRes = await fetch("https://axonlabs.ai/hlc-strapi/api/questions?populate=options");
  const questionsJson = await questionsRes.json();
  //console.log(questionsJson)
  const questions = questionsJson.data.map(item => ({
    createdAt: item.createdAt,
	heading: item.heading,
    text: item.text,
    type: item.type,
    options: item.options || []
  }));
  //console.log(questions)
  //console.log({
  //  ...homeData,
   // questions
  //})
  // Merge both into one object
  return {
    ...homeData,
    questions
  };
};